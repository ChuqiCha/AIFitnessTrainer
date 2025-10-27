import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Button = ({ 
  title, 
  onPress, 
  variant = 'primary', 
  icon, 
  disabled = false,
  style,
  textStyle 
}) => {
  const getButtonStyle = () => {
    switch (variant) {
      case 'primary':
        return styles.primaryButton;
      case 'secondary':
        return styles.secondaryButton;
      case 'danger':
        return styles.dangerButton;
      default:
        return styles.primaryButton;
    }
  };

  const getTextStyle = () => {
    switch (variant) {
      case 'primary':
        return styles.primaryButtonText;
      case 'secondary':
        return styles.secondaryButtonText;
      case 'danger':
        return styles.dangerButtonText;
      default:
        return styles.primaryButtonText;
    }
  };

  if (variant === 'primary') {
    return (
      <TouchableOpacity 
        style={[getButtonStyle(), style]} 
        onPress={onPress}
        disabled={disabled}
      >
        <LinearGradient
          colors={disabled ? ['#666', '#555'] : ['#00d4aa', '#00a8cc']}
          style={styles.buttonGradient}
        >
          {icon && <Icon name={icon} size={20} color="#fff" />}
          <Text style={[getTextStyle(), textStyle, icon && styles.buttonTextWithIcon]}>
            {title}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity 
      style={[getButtonStyle(), style]} 
      onPress={onPress}
      disabled={disabled}
    >
      {icon && <Icon name={icon} size={20} color={variant === 'secondary' ? '#00d4aa' : '#ff6b6b'} />}
      <Text style={[getTextStyle(), textStyle, icon && styles.buttonTextWithIcon]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  primaryButton: {
    borderRadius: 15,
    overflow: 'hidden',
  },
  secondaryButton: {
    backgroundColor: '#2d2d2d',
    borderRadius: 15,
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: '#00d4aa',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dangerButton: {
    backgroundColor: '#2d2d2d',
    borderRadius: 15,
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: '#ff6b6b',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonGradient: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 20,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButtonText: {
    color: '#00d4aa',
    fontSize: 16,
    fontWeight: '600',
  },
  dangerButtonText: {
    color: '#ff6b6b',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonTextWithIcon: {
    marginLeft: 8,
  },
});

export default Button;
