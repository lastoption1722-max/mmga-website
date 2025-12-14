import React, { useState } from 'react';
import styled from 'styled-components';
import { Link } from 'react-scroll';
import { FaFacebook, FaInstagram, FaEnvelope } from 'react-icons/fa';

const FooterContainer = styled.footer`
  background-color: ${({ theme }) => theme.colors.white};
  border-top: 3px solid ${({ theme }) => theme.colors.primary};
  padding: ${({ theme }) => theme.spacing.xxl} ${({ theme }) => theme.spacing.xl};
`;

const FooterWrapper = styled.div`
  max-width: ${({ theme }) => theme.breakpoints.wide};
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.xxl};
  align-items: start;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.xl};
    text-align: center;
  }
`;

const FooterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`;

const FooterTitle = styled.h4`
  font-size: ${({ theme }) => theme.fontSizes.large};
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  font-weight: 700;
`;

const Copyright = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.medium};
  color: ${({ theme }) => theme.colors.gray.dark};
  line-height: 1.6;
`;

const QuickLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const FooterLink = styled(Link)`
  font-size: ${({ theme }) => theme.fontSizes.medium};
  color: ${({ theme }) => theme.colors.gray.dark};
  cursor: pointer;
  transition: ${({ theme }) => theme.transitions.fast};
  width: fit-content;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: 100%;
  }
`;

const SocialSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const SocialIcons = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.lg};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    justify-content: center;
  }
`;

const SocialIcon = styled.a`
  font-size: ${({ theme }) => theme.fontSizes.xxlarge};
  color: ${({ theme }) => theme.colors.gray.dark};
  transition: ${({ theme }) => theme.transitions.fast};
  display: flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  border-radius: ${({ theme }) => theme.borderRadius.round};
  background-color: ${({ theme }) => theme.colors.gray.light};

  &:hover {
    color: ${({ theme }) => theme.colors.white};
    background-color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-3px);
  }
`;

const NewsletterForm = styled.form`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: column;
  }
`;

const NewsletterInput = styled.input`
  flex: 1;
  padding: ${({ theme }) => theme.spacing.md};
  border: 2px solid ${({ theme }) => theme.colors.gray.medium};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  font-size: ${({ theme }) => theme.fontSizes.medium};
  transition: ${({ theme }) => theme.transitions.fast};

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
    outline: none;
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.gray.medium};
  }
`;

const NewsletterButton = styled.button`
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  font-weight: 600;
  font-size: ${({ theme }) => theme.fontSizes.medium};
  white-space: nowrap;
  transition: ${({ theme }) => theme.transitions.medium};

  &:hover {
    background-color: #c40812;
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`;

const NewsletterMessage = styled.p<{ $type: 'success' | 'error' }>`
  font-size: ${({ theme }) => theme.fontSizes.small};
  color: ${({ $type, theme }) => ($type === 'success' ? '#155724' : theme.colors.primary)};
  margin-top: ${({ theme }) => theme.spacing.xs};
`;

const BottomBar = styled.div`
  max-width: ${({ theme }) => theme.breakpoints.wide};
  margin: ${({ theme }) => theme.spacing.xl} auto 0;
  padding-top: ${({ theme }) => theme.spacing.xl};
  border-top: 1px solid ${({ theme }) => theme.colors.gray.medium};
  text-align: center;
  font-size: ${({ theme }) => theme.fontSizes.small};
  color: ${({ theme }) => theme.colors.gray.dark};
`;

const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'success' | 'error' | null>(null);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newsletterEmail)) {
      setNewsletterStatus('error');
      return;
    }

    // Here you would typically send to a newsletter service
    console.log('Newsletter signup:', newsletterEmail);
    setNewsletterStatus('success');
    setNewsletterEmail('');

    // Clear message after 3 seconds
    setTimeout(() => {
      setNewsletterStatus(null);
    }, 3000);
  };

  const currentYear = new Date().getFullYear();

  return (
    <FooterContainer>
      <FooterWrapper>
        <FooterSection>
          <FooterTitle>MMGA</FooterTitle>
          <Copyright>
            © {currentYear} Maharashtra Mature Gymnastics Association. All rights reserved.
          </Copyright>
          <Copyright>
            Empowering mature athletes through excellence in gymnastics.
          </Copyright>
        </FooterSection>

        <FooterSection>
          <FooterTitle>Quick Links</FooterTitle>
          <QuickLinks>
            <FooterLink to="home" smooth={true} duration={500} offset={-80}>
              Home
            </FooterLink>
            <FooterLink to="team" smooth={true} duration={500} offset={-80}>
              Team
            </FooterLink>
            <FooterLink to="about" smooth={true} duration={500} offset={-80}>
              About Us
            </FooterLink>
            <FooterLink to="contact" smooth={true} duration={500} offset={-80}>
              Contact Us
            </FooterLink>
          </QuickLinks>
        </FooterSection>

        <FooterSection>
          <SocialSection>
            <FooterTitle>Connect With Us</FooterTitle>
            <SocialIcons>
              <SocialIcon
                href="https://facebook.com/mmga"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FaFacebook />
              </SocialIcon>
              <SocialIcon
                href="https://instagram.com/mmga"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </SocialIcon>
            </SocialIcons>

            <div>
              <FooterTitle>Newsletter</FooterTitle>
              <NewsletterForm onSubmit={handleNewsletterSubmit}>
                <NewsletterInput
                  type="email"
                  placeholder="Your email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                />
                <NewsletterButton type="submit">
                  <FaEnvelope /> Subscribe
                </NewsletterButton>
              </NewsletterForm>
              {newsletterStatus && (
                <NewsletterMessage $type={newsletterStatus}>
                  {newsletterStatus === 'success'
                    ? 'Thank you for subscribing!'
                    : 'Please enter a valid email address.'}
                </NewsletterMessage>
              )}
            </div>
          </SocialSection>
        </FooterSection>
      </FooterWrapper>

      <BottomBar>
        Designed with ❤️ for the gymnastics community
      </BottomBar>
    </FooterContainer>
  );
};

export default Footer;
