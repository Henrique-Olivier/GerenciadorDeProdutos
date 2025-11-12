import styled from 'styled-components';
import { Button, Card } from '@mui/material';

export const StyledCard = styled(Card)`
  padding: 24px;
  margin: 16px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

export const StyledButton = styled(Button)`
  margin: 8px;
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 20px;
`;

export const Title = styled.h1`
  color: #1976d2;
  margin-bottom: 20px;
`;
