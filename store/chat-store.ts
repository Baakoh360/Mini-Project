import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persist, createJSONStorage } from 'zustand/middleware';

export type MessageType = {
    id: string;
    text: string;
    sender: 'user' | 'therapist';
    timestamp: string;
};

type ChatSession = {
    therapistId: string;
    therapistName?: string; // Added to store therapist name
    messages: MessageType[];
    lastUpdated: string;
};

interface ChatState {
    chatSessions: Record<string, ChatSession>; // therapistId -> ChatSession
    isLoading: boolean;
    error: string | null;

    // Actions
    getMessages: (therapistId: string) => MessageType[];
    addMessage: (therapistId: string, message: MessageType) => void;
    addMessages: (therapistId: string, messages: MessageType[]) => void;
    updateMessage: (therapistId: string, messageId: string, newText: string) => void;
    updateMessageAndRegenerateResponse: (therapistId: string, messageId: string, newText: string) => boolean;
    deleteMessage: (therapistId: string, messageId: string) => void;
    initializeChat: (therapistId: string, therapistName: string) => void;
    getChatSession: (therapistId: string) => ChatSession | undefined;
    clearChat: (therapistId: string) => void;
    clearAllChats: () => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;

    // Utility methods
    getLastMessage: (therapistId: string) => MessageType | undefined;
    getAllChatSessions: () => ChatSession[];
    hasMessages: (therapistId: string) => boolean;
}

export const useChatStore = create<ChatState>()(
    persist(
        (set, get) => ({
            chatSessions: {},
            isLoading: false,
            error: null,

            getMessages: (therapistId: string) => {
                const session = get().chatSessions[therapistId];
                return session?.messages || [];
            },

            addMessage: (therapistId: string, message: MessageType) => {
                set((state) => {
                    const existingSession = state.chatSessions[therapistId];

                    return {
                        chatSessions: {
                            ...state.chatSessions,
                            [therapistId]: {
                                therapistId,
                                therapistName: existingSession?.therapistName,
                                messages: [
                                    ...(existingSession?.messages || []),
                                    message,
                                ],
                                lastUpdated: new Date().toISOString(),
                            },
                        },
                    };
                });
            },

            addMessages: (therapistId: string, messages: MessageType[]) => {
                set((state) => {
                    const existingSession = state.chatSessions[therapistId];

                    return {
                        chatSessions: {
                            ...state.chatSessions,
                            [therapistId]: {
                                therapistId,
                                therapistName: existingSession?.therapistName,
                                messages: [
                                    ...(existingSession?.messages || []),
                                    ...messages,
                                ],
                                lastUpdated: new Date().toISOString(),
                            },
                        },
                    };
                });
            },

            updateMessage: (therapistId: string, messageId: string, newText: string) => {
                set((state) => {
                    const session = state.chatSessions[therapistId];
                    if (!session) return state;

                    const messageIndex = session.messages.findIndex(msg => msg.id === messageId);
                    if (messageIndex === -1) return state;

                    const message = session.messages[messageIndex];

                    // If it's a user message, we need to remove the AI response that followed it
                    let updatedMessages = [...session.messages];

                    if (message.sender === 'user') {
                        // Find the next therapist message after this user message
                        const nextTherapistMessageIndex = updatedMessages.findIndex(
                            (msg, index) => index > messageIndex && msg.sender === 'therapist'
                        );

                        // Remove the AI response if it exists
                        if (nextTherapistMessageIndex !== -1) {
                            updatedMessages.splice(nextTherapistMessageIndex, 1);
                        }
                    }

                    // Update the message text
                    updatedMessages[messageIndex] = {
                        ...message,
                        text: newText,
                        timestamp: new Date().toISOString()
                    };

                    return {
                        chatSessions: {
                            ...state.chatSessions,
                            [therapistId]: {
                                ...session,
                                messages: updatedMessages,
                                lastUpdated: new Date().toISOString(),
                            },
                        },
                    };
                });
            },

            updateMessageAndRegenerateResponse: (therapistId: string, messageId: string, newText: string) => {
                const session = get().chatSessions[therapistId];
                if (!session) return false;

                const messageIndex = session.messages.findIndex(msg => msg.id === messageId);
                if (messageIndex === -1) return false;

                const message = session.messages[messageIndex];

                // Only proceed if it's a user message
                if (message.sender !== 'user') return false;

                // Use the updateMessage method which already handles removing the AI response
                get().updateMessage(therapistId, messageId, newText);

                // Return true to indicate that a new AI response should be generated
                return true;
            },

            deleteMessage: (therapistId: string, messageId: string) => {
                set((state) => {
                    const session = state.chatSessions[therapistId];
                    if (!session) return state;

                    const filteredMessages = session.messages.filter(
                        message => message.id !== messageId
                    );

                    return {
                        chatSessions: {
                            ...state.chatSessions,
                            [therapistId]: {
                                ...session,
                                messages: filteredMessages,
                                lastUpdated: new Date().toISOString(),
                            },
                        },
                    };
                });
            },

            initializeChat: (therapistId: string, therapistName: string) => {
                const existingSession = get().chatSessions[therapistId];

                // Only initialize if no existing session or if session is empty
                if (!existingSession || existingSession.messages.length === 0) {
                    const initialMessage: MessageType = {
                        id: `msg_${Date.now()}`,
                        text: `Hi there! I'm ${therapistName}. How can I help you today?`,
                        sender: 'therapist',
                        timestamp: new Date().toISOString(),
                    };

                    set((state) => ({
                        chatSessions: {
                            ...state.chatSessions,
                            [therapistId]: {
                                therapistId,
                                therapistName,
                                messages: [initialMessage],
                                lastUpdated: new Date().toISOString(),
                            },
                        },
                    }));
                } else if (existingSession && !existingSession.therapistName) {
                    // Update existing session with therapist name if missing
                    set((state) => ({
                        chatSessions: {
                            ...state.chatSessions,
                            [therapistId]: {
                                ...existingSession,
                                therapistName,
                            },
                        },
                    }));
                }
            },

            getChatSession: (therapistId: string) => {
                return get().chatSessions[therapistId];
            },

            clearChat: (therapistId: string) => {
                set((state) => {
                    const newSessions = { ...state.chatSessions };
                    delete newSessions[therapistId];
                    return { chatSessions: newSessions };
                });
            },

            clearAllChats: () => {
                set({ chatSessions: {} });
            },

            setLoading: (loading: boolean) => {
                set({ isLoading: loading });
            },

            setError: (error: string | null) => {
                set({ error });
            },

            // Utility methods
            getLastMessage: (therapistId: string) => {
                const messages = get().getMessages(therapistId);
                return messages.length > 0 ? messages[messages.length - 1] : undefined;
            },

            getAllChatSessions: () => {
                return Object.values(get().chatSessions).sort(
                    (a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime()
                );
            },

            hasMessages: (therapistId: string) => {
                const session = get().chatSessions[therapistId];
                return Boolean(session && session.messages.length > 0);
            },
        }),
        {
            name: 'innerease-chat-storage',
            storage: createJSONStorage(() => AsyncStorage),
            // Optional: Add version for future migrations
            version: 1,
            // Optional: Customize what gets persisted
            partialize: (state) => ({
                chatSessions: state.chatSessions,
                // Don't persist loading and error states
            }),
        }
    )
);