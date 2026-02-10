import { renderHook, act } from '@testing-library/react';
import { CartProvider, useCart } from '../CartContext';

describe('CartContext', () => {
  it('should initialize with empty cart', () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: CartProvider,
    });

    expect(result.current.cartItems).toEqual([]);
    expect(result.current.getCartItemsCount()).toBe(0);
  });

  it('should add item to cart', () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: CartProvider,
    });

    act(() => {
      result.current.addToCart('prod1', 2);
    });

    expect(result.current.cartItems).toEqual([
      { productId: 'prod1', quantity: 2 },
    ]);
    expect(result.current.getCartItemsCount()).toBe(2);
  });

  it('should increment quantity when adding existing item', () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: CartProvider,
    });

    act(() => {
      result.current.addToCart('prod1', 2);
      result.current.addToCart('prod1', 3);
    });

    expect(result.current.cartItems).toEqual([
      { productId: 'prod1', quantity: 5 },
    ]);
    expect(result.current.getCartItemsCount()).toBe(5);
  });

  it('should add different items to cart', () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: CartProvider,
    });

    act(() => {
      result.current.addToCart('prod1', 2);
      result.current.addToCart('prod2', 1);
    });

    expect(result.current.cartItems).toEqual([
      { productId: 'prod1', quantity: 2 },
      { productId: 'prod2', quantity: 1 },
    ]);
    expect(result.current.getCartItemsCount()).toBe(3);
  });

  it('should remove item from cart', () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: CartProvider,
    });

    act(() => {
      result.current.addToCart('prod1', 2);
      result.current.addToCart('prod2', 1);
      result.current.removeFromCart('prod1');
    });

    expect(result.current.cartItems).toEqual([
      { productId: 'prod2', quantity: 1 },
    ]);
    expect(result.current.getCartItemsCount()).toBe(1);
  });

  it('should update item quantity', () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: CartProvider,
    });

    act(() => {
      result.current.addToCart('prod1', 2);
      result.current.updateQuantity('prod1', 5);
    });

    expect(result.current.cartItems).toEqual([
      { productId: 'prod1', quantity: 5 },
    ]);
    expect(result.current.getCartItemsCount()).toBe(5);
  });

  it('should remove item when quantity updated to zero', () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: CartProvider,
    });

    act(() => {
      result.current.addToCart('prod1', 2);
      result.current.addToCart('prod2', 1);
      result.current.updateQuantity('prod1', 0);
    });

    expect(result.current.cartItems).toEqual([
      { productId: 'prod2', quantity: 1 },
    ]);
    expect(result.current.getCartItemsCount()).toBe(1);
  });

  it('should clear cart', () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: CartProvider,
    });

    act(() => {
      result.current.addToCart('prod1', 2);
      result.current.addToCart('prod2', 1);
      result.current.clearCart();
    });

    expect(result.current.cartItems).toEqual([]);
    expect(result.current.getCartItemsCount()).toBe(0);
  });

  it('should calculate cart total correctly', () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: CartProvider,
    });

    const mockProducts = {
      prod1: { price: 10.50 },
      prod2: { price: 25.00 },
    };

    act(() => {
      result.current.addToCart('prod1', 2);
      result.current.addToCart('prod2', 1);
    });

    const total = result.current.getCartTotal(mockProducts as any);
    expect(total).toBe(46.00);
  });

  it('should default quantity to 1 when not provided', () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: CartProvider,
    });

    act(() => {
      result.current.addToCart('prod1');
    });

    expect(result.current.cartItems).toEqual([
      { productId: 'prod1', quantity: 1 },
    ]);
    expect(result.current.getCartItemsCount()).toBe(1);
  });

  it('should throw error when useCart is used outside CartProvider', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      renderHook(() => useCart());
    }).toThrow('useCart must be used within a CartProvider');

    consoleError.mockRestore();
  });
});