import { Typography, ButtonGroup } from '@mui/material';
import { Add, Remove } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { increment, decrement, incrementByAmount } from '../features/exampleSlice';
import { StyledCard, StyledButton, Container, Title } from './StyledComponents';

function Counter() {
    const count = useAppSelector((state) => state.example.value);
    const dispatch = useAppDispatch();

    return (
        <Container>
            <Title>Gerenciador de Produtos</Title>
            <StyledCard>
                <Typography variant="h4" gutterBottom align="center">
                    Contador: {count}
                </Typography>
                <ButtonGroup variant="contained" fullWidth>
                    <StyledButton
                        startIcon={<Remove />}
                        onClick={() => dispatch(decrement())}
                        color="error"
                    >
                        Decrementar
                    </StyledButton>
                    <StyledButton
                        startIcon={<Add />}
                        onClick={() => dispatch(increment())}
                        color="success"
                    >
                        Incrementar
                    </StyledButton>
                </ButtonGroup>
                <StyledButton
                    variant="outlined"
                    fullWidth
                    onClick={() => dispatch(incrementByAmount(5))}
                >
                    Adicionar 5
                </StyledButton>
            </StyledCard>
        </Container>
    );
}

export default Counter;
