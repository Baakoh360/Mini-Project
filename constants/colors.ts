// Legacy color palette for InnerEase app
// Note: For new components, use useThemeStore() instead for dark theme support

const colors = {
  primary: '#5B9AA0', // Soft teal - main brand color
  secondary: '#D8B4A0', // Soft peach - accent color
  background: '#F5F5F7', // Light gray background
  card: '#FFFFFF', // White card background
  text: {
    primary: '#333333', // Dark gray for primary text
    secondary: '#666666', // Medium gray for secondary text
    muted: '#999999', // Light gray for muted text
  },
  button: {
    primary: '#5B9AA0', // Same as primary
    secondary: '#D8B4A0', // Same as secondary
    danger: '#E76F51', // Soft red for warnings/danger
  },
  mood: {
    great: '#81B29A', // Soft green
    good: '#A7C5EB', // Soft blue
    okay: '#F9C74F', // Soft yellow
    bad: '#F4A261', // Soft orange
    awful: '#E76F51', // Soft red
  },
  border: '#E1E1E1', // Light gray border
  shadow: 'rgba(0, 0, 0, 0.1)', // Shadow color
};

export default colors;