import styled from 'styled-components';

export const NavLink = styled.a`
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  font-weight: 500;
  padding: 10px 16px;
  border-radius: 8px;
  transition: all 0.2s ease;
  background-color: rgba(255, 255, 255, 0.05);
  font-size: 0.95rem;
  cursor: pointer;

  /* CSS nesting provided by styled-components */
  &:hover {
    color: #ef4444; /* red on hover */
    background-color: rgba(239, 68, 68, 0.1); 
  }

  @media (max-width: 600px) {
    display: none; /* hides on mobile */
  }
`;
