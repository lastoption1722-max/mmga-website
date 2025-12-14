import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const HeroSection = styled.section`
  position: relative;
  height: 100vh;
  min-height: 600px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
`;

const HeroImage = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('/images/hero.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: ${({ theme }) => theme.colors.overlay};
  }
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 2;
  text-align: center;
  color: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.spacing.xl};
  max-width: 900px;
`;

const HeroTitle = styled(motion.h1)`
  font-size: ${({ theme }) => theme.fontSizes.hero};
  font-weight: 800;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  color: ${({ theme }) => theme.colors.white};
  line-height: 1.1;
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.7);

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.fontSizes.xxxlarge};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.fontSizes.xxlarge};
  }
`;

const AnimatedText = styled.span<{ $visible: boolean }>`
  display: inline-block;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: ${({ $visible }) => ($visible ? 'translateY(0)' : 'translateY(20px)')};
  transition: opacity 0.3s ease, transform 0.3s ease;
`;

const HeroTagline = styled(motion.p)`
  font-size: ${({ theme }) => theme.fontSizes.xlarge};
  font-weight: 300;
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
  color: ${({ theme }) => theme.colors.white};
  text-shadow: 1px 1px 4px rgba(0, 0, 0, 0.7);

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.fontSizes.large};
  }
`;

const CTAButton = styled(motion.button)`
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  font-size: ${({ theme }) => theme.fontSizes.large};
  font-weight: 600;
  padding: ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.xxl};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  box-shadow: ${({ theme }) => theme.shadows.medium};
  transition: ${({ theme }) => theme.transitions.medium};

  &:hover {
    background-color: #c40812;
    box-shadow: ${({ theme }) => theme.shadows.hover};
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.fontSizes.medium};
    padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.xl};
  }
`;

const Hero: React.FC = () => {
  const fullText = 'Maharashtra Mature Gymnastics Association';
  const [visibleChars, setVisibleChars] = useState<boolean[]>(
    new Array(fullText.length).fill(false)
  );

  useEffect(() => {
    const words = fullText.split(' ');
    let charIndex = 0;
    const charTimers: NodeJS.Timeout[] = [];

    words.forEach((word) => {
      word.split('').forEach(() => {
        const timer = setTimeout(() => {
          setVisibleChars((prev) => {
            const newVisible = [...prev];
            newVisible[charIndex] = true;
            return newVisible;
          });
        }, charIndex * 50); // 50ms delay per character
        charTimers.push(timer);
        charIndex++;
      });
      // Add space
      charIndex++;
    });

    return () => {
      charTimers.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  const renderAnimatedText = () => {
    let charIndex = 0;
    return fullText.split(' ').map((word, wordIndex) => (
      <React.Fragment key={wordIndex}>
        {word.split('').map((char) => {
          const currentIndex = charIndex++;
          return (
            <AnimatedText key={currentIndex} $visible={visibleChars[currentIndex]}>
              {char}
            </AnimatedText>
          );
        })}
        {wordIndex < fullText.split(' ').length - 1 && ' '}
      </React.Fragment>
    ));
  };

  const handleScrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <HeroSection id="home">
      <HeroImage />
      <HeroContent>
        <HeroTitle>{renderAnimatedText()}</HeroTitle>
        <HeroTagline
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.8 }}
        >
          Maharashtra Mature Gymnastics Association
        </HeroTagline>
        <CTAButton
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 3, duration: 0.5 }}
          onClick={handleScrollToContact}
        >
          Join Us Today
        </CTAButton>
      </HeroContent>
    </HeroSection>
  );
};

export default Hero;
