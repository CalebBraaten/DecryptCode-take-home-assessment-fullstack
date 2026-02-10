import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function OrderConfirmation() {
  const navigate = useNavigate();
  useCart();

  useEffect(() => {
    navigate('/');
  }, [navigate]);

  return null;
}