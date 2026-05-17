'use client';

import { useRouter } from 'next/navigation';
import { Box, Typography, Button, Container } from '@mui/material';

const NotFoundPage = () => {
  const router = useRouter();

  const handleGoHome = () => {
    router.push('/');
  };

  const handleGoBack = () => {
    router.back();
  };

  return (
    <Container maxWidth="md" sx={{ textAlign: 'center', mt: 8 }}>
      <Box>
        <Typography variant="h1" component="h1" gutterBottom sx={{ fontSize: '6rem', fontWeight: 'bold', color: 'text.secondary' }}>
          404
        </Typography>
        <Typography variant="h4" component="h2" gutterBottom>
          Сторінка не знайдена
        </Typography>
        <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary' }}>
          Вибачте, але сторінка, яку ви шукаєте в приватній області, не існує або була переміщена.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button variant="contained" onClick={handleGoHome}>
            На головну
          </Button>
          <Button variant="outlined" onClick={handleGoBack}>
            Повернутися назад
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default NotFoundPage;