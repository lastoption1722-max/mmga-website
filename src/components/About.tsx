import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaTrophy, FaCalendar, FaUsers, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const AboutSection = styled.section`
  padding: ${({ theme }) => theme.spacing.xxxl} ${({ theme }) => theme.spacing.xl};
  background-color: ${({ theme }) => theme.colors.white};
`;

const Container = styled.div`
  max-width: ${({ theme }) => theme.breakpoints.wide};
  margin: 0 auto;
`;

const SectionTitle = styled.h2`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
  color: ${({ theme }) => theme.colors.black};
  position: relative;
  
  &::after {
    content: '';
    display: block;
    width: 80px;
    height: 4px;
    background-color: ${({ theme }) => theme.colors.primary};
    margin: ${({ theme }) => theme.spacing.md} auto 0;
    border-radius: ${({ theme }) => theme.borderRadius.small};
  }
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.xxl};
  margin-bottom: ${({ theme }) => theme.spacing.xxxl};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.xl};
  }
`;

const TextContent = styled(motion.div)`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const AboutText = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.large};
  line-height: 1.8;
  color: ${({ theme }) => theme.colors.gray.dark};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const HighlightText = styled.span`
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 600;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.lg};
  margin-top: ${({ theme }) => theme.spacing.xl};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled(motion.div)`
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary} 0%, #c40812 100%);
  color: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.spacing.xl};
  border-radius: ${({ theme }) => theme.borderRadius.large};
  text-align: center;
  box-shadow: ${({ theme }) => theme.shadows.medium};
`;

const StatIcon = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.xxxlarge};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const StatLabel = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.small};
  opacity: 0.9;
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const StatValue = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.xxlarge};
  font-weight: 700;
`;

const GalleryWrapper = styled(motion.div)`
  position: relative;
  border-radius: ${({ theme }) => theme.borderRadius.large};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.large};
`;

const GalleryContainer = styled.div`
  position: relative;
  width: 100%;
  height: 400px;
  background-color: ${({ theme }) => theme.colors.gray.medium};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    height: 300px;
  }
`;

// Image component removed as using placeholder instead

const GalleryPlaceholder = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary} 0%, #c40812 100%);
  color: ${({ theme }) => theme.colors.white};
  font-size: ${({ theme }) => theme.fontSizes.xxlarge};
  font-weight: 700;
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xl};
`;

const GalleryNav = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background-color: rgba(255, 255, 255, 0.9);
  color: ${({ theme }) => theme.colors.primary};
  border: none;
  width: 50px;
  height: 50px;
  border-radius: ${({ theme }) => theme.borderRadius.round};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${({ theme }) => theme.fontSizes.large};
  cursor: pointer;
  transition: ${({ theme }) => theme.transitions.fast};
  z-index: 10;

  &:hover {
    background-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.white};
  }

  &:first-of-type {
    left: ${({ theme }) => theme.spacing.lg};
  }

  &:last-of-type {
    right: ${({ theme }) => theme.spacing.lg};
  }
`;

const GalleryIndicators = styled.div`
  position: absolute;
  bottom: ${({ theme }) => theme.spacing.lg};
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const Indicator = styled.button<{ $active: boolean }>`
  width: 12px;
  height: 12px;
  border-radius: ${({ theme }) => theme.borderRadius.round};
  background-color: ${({ $active, theme }) => 
    $active ? theme.colors.primary : 'rgba(255, 255, 255, 0.5)'};
  border: none;
  cursor: pointer;
  transition: ${({ theme }) => theme.transitions.fast};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primary};
  }
`;

const AchievementsSection = styled.div`
  margin-top: ${({ theme }) => theme.spacing.xxxl};
`;

const AchievementsList = styled.ul`
  list-style: none;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.lg};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`;

const AchievementItem = styled(motion.li)`
  padding: ${({ theme }) => theme.spacing.lg};
  background-color: ${({ theme }) => theme.colors.gray.light};
  border-left: 4px solid ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  font-size: ${({ theme }) => theme.fontSizes.medium};
  line-height: 1.6;
`;

const About: React.FC = () => {
  const [currentImage, setCurrentImage] = useState(0);

  const galleryImages = [
    '/images/gallery1.jpg',
    '/images/gallery2.jpg',
    '/images/gallery3.jpg',
  ];

  const achievements = [
    'State Championship Winners 2023',
    'Over 500 members trained since establishment',
    'Certified by National Gymnastics Federation',
    'Specialized programs for mature athletes',
    'State-of-the-art training facilities',
    'Regular national and international competitions',
  ];

  const stats = [
    { icon: <FaCalendar />, label: 'Established', value: '2015' },
    { icon: <FaUsers />, label: 'Active Members', value: '200+' },
    { icon: <FaTrophy />, label: 'Championships', value: '15+' },
  ];

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <AboutSection id="about">
      <Container>
        <SectionTitle>About Us</SectionTitle>
        
        <ContentGrid>
          <TextContent
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <AboutText>
              The <HighlightText>Maharashtra Mature Gymnastics Association (MMGA)</HighlightText> was 
              founded in 2015 with a vision to promote gymnastics among mature athletes across Maharashtra.
            </AboutText>
            <AboutText>
              We believe that age is just a number when it comes to fitness and athletic excellence. 
              Our specialized programs are designed to help mature individuals discover the joy of 
              gymnastics while maintaining safety and proper technique.
            </AboutText>
            <AboutText>
              With world-class coaches, modern facilities, and a supportive community, we've helped 
              hundreds of athletes achieve their fitness goals and compete at state and national levels.
            </AboutText>

            <StatsGrid>
              {stats.map((stat, index) => (
                <StatCard
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <StatIcon>{stat.icon}</StatIcon>
                  <StatLabel>{stat.label}</StatLabel>
                  <StatValue>{stat.value}</StatValue>
                </StatCard>
              ))}
            </StatsGrid>
          </TextContent>

          <GalleryWrapper
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GalleryContainer>
              <GalleryPlaceholder>
                Maharashtra Mature Gymnastics Association
              </GalleryPlaceholder>
              <GalleryNav onClick={prevImage}>
                <FaChevronLeft />
              </GalleryNav>
              <GalleryNav onClick={nextImage}>
                <FaChevronRight />
              </GalleryNav>
              <GalleryIndicators>
                {galleryImages.map((_, index) => (
                  <Indicator
                    key={index}
                    $active={currentImage === index}
                    onClick={() => setCurrentImage(index)}
                  />
                ))}
              </GalleryIndicators>
            </GalleryContainer>
          </GalleryWrapper>
        </ContentGrid>

        <AchievementsSection>
          <SectionTitle>Key Achievements</SectionTitle>
          <AchievementsList>
            {achievements.map((achievement, index) => (
              <AchievementItem
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                {achievement}
              </AchievementItem>
            ))}
          </AchievementsList>
        </AchievementsSection>
      </Container>
    </AboutSection>
  );
};

export default About;
