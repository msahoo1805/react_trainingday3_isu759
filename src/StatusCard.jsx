import styled from 'styled-components';

const CardContainer = styled.div`
  background-color: ${(props) => (props.type === 'error' ? '#ef4444' : props.type === 'success' ? '#22c55e' : '#3b82f6')};
  color: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.2), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
  font-weight: 500;
  font-size: 1.1rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  gap: 12px;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 8px 10px -6px rgba(0, 0, 0, 0.2);
  }
`;

const Icon = styled.span`
  font-size: 1.5rem;
  background: rgba(255, 255, 255, 0.2);
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
`;

const StatusCard = ({ type, message }) => {
  const icon = type === 'success' ? '✓' : type === 'error' ? '!' : 'i';
  
  return (
    <CardContainer type={type}>
      <Icon>{icon}</Icon>
      <div>{message}</div>
    </CardContainer>
  );
};

export default StatusCard;
