import toast from 'react-hot-toast';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DEMO_USERS, SHIPPING_FEE, TAX_RATE } from '../constants/app';
import { mockOrders } from '../data/mockOrders';
import { productsSeed } from '../data/products';
import { makeOrderId } from '../utils/formatters';

const withoutPassword = (user) => {
  if (!user) return null;
  const { password, ...safeUser } = user;
  return safeUser;
};

const cartTotals = (cart) => {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * TAX_RATE;
  const shipping = subtotal > 0 ? SHIPPING_FEE : 0;
  return { subtotal, tax, shipping, total: subtotal + tax + shipping };
};

export const useStore = create(
  persist(
    (set, get) => ({
      products: productsSeed,
      users: DEMO_USERS,
      authUser: null,
      cart: [],
      wishlist: [],
      orders: mockOrders,
      loading: false,

      setLoading: (loading) => set({ loading }),

      register: (payload) => {
        const normalizedEmail = payload.email.trim().toLowerCase();
        const exists = get().users.some((user) => user.email.toLowerCase() === normalizedEmail);
        if (exists) {
          toast.error('Email already registered');
          return false;
        }
        const user = { id: `usr-${Date.now()}`, role: 'user', blocked: false, ...payload, email: normalizedEmail };
        set((state) => ({ users: [...state.users, user], authUser: withoutPassword(user) }));
        toast.success('Account created successfully');
        return true;
      },

      login: ({ email, password }) => {
        const normalizedEmail = email.trim().toLowerCase();
        const user = get().users.find((item) => item.email.toLowerCase() === normalizedEmail && item.password === password);
        if (!user) {
          toast.error('Invalid email or password');
          return false;
        }
        if (user.blocked) {
          toast.error('This account is blocked');
          return false;
        }
        set({ authUser: withoutPassword(user) });
        toast.success(`Welcome back, ${user.name}`);
        return true;
      },

      logout: () => {
        set({ authUser: null });
        toast.success('Logged out');
      },

      addToCart: (product, quantity = 1) => {
        set((state) => {
          const existing = state.cart.find((item) => item.id === product.id);
          const cart = existing
            ? state.cart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item))
            : [...state.cart, { ...product, quantity }];
          return { cart };
        });
        toast.success('Added to cart');
      },

      updateCartQuantity: (id, quantity) => {
        if (quantity < 1) return;
        set((state) => ({ cart: state.cart.map((item) => (item.id === id ? { ...item, quantity } : item)) }));
      },

      removeFromCart: (id) => {
        set((state) => ({ cart: state.cart.filter((item) => item.id !== id) }));
        toast.success('Item removed');
      },

      clearCart: () => set({ cart: [] }),

      toggleWishlist: (product) => {
        const exists = get().wishlist.some((item) => item.id === product.id);
        set((state) => ({
          wishlist: exists ? state.wishlist.filter((item) => item.id !== product.id) : [...state.wishlist, product],
        }));
        toast.success(exists ? 'Removed from wishlist' : 'Added to wishlist');
      },

      addProduct: (product) => {
        const next = {
          ...product,
          id: `p-${Date.now()}`,
          price: Number(product.price),
          oldPrice: Number(product.oldPrice || product.price),
          discount: Number(product.discount || 0),
          rating: Number(product.rating || 4.5),
          reviews: Number(product.reviews || 0),
          stock: Number(product.stock || 0),
          createdAt: new Date().toISOString().slice(0, 10),
          gallery: product.gallery?.length ? product.gallery : [product.image],
        };
        set((state) => ({ products: [next, ...state.products] }));
        toast.success('Product added');
      },

      updateProduct: (id, product) => {
        const normalizeProduct = (item) => ({
          ...item,
          ...product,
          price: Number(product.price),
          oldPrice: Number(product.oldPrice || product.price),
          discount: Number(product.discount || 0),
          rating: Number(product.rating || item.rating),
          reviews: Number(product.reviews || item.reviews),
          stock: Number(product.stock || 0),
          gallery: product.gallery?.length ? product.gallery : [product.image],
        });
        set((state) => ({
          products: state.products.map((item) => (item.id === id ? normalizeProduct(item) : item)),
          cart: state.cart.map((item) => (item.id === id ? { ...normalizeProduct(item), quantity: item.quantity } : item)),
          wishlist: state.wishlist.map((item) => (item.id === id ? normalizeProduct(item) : item)),
        }));
        toast.success('Product updated');
      },

      deleteProduct: (id) => {
        set((state) => ({
          products: state.products.filter((product) => product.id !== id),
          cart: state.cart.filter((item) => item.id !== id),
          wishlist: state.wishlist.filter((item) => item.id !== id),
        }));
        toast.success('Product deleted');
      },

      placeOrder: (shipping, paymentMethod) => {
        const { authUser, cart } = get();
        if (!cart.length) {
          toast.error('Your cart is empty');
          return null;
        }
        const totals = cartTotals(cart);
        const order = {
          id: makeOrderId(),
          userId: authUser?.id,
          createdAt: new Date().toISOString().slice(0, 10),
          status: 'Pending',
          total: totals.total,
          items: cart.map(({ id, name, price, quantity, image }) => ({ productId: id, name, price, quantity, image })),
          shipping,
          paymentMethod,
        };
        set((state) => ({ orders: [order, ...state.orders], cart: [] }));
        toast.success('Order placed successfully');
        return order.id;
      },

      updateOrderStatus: (id, status) => {
        set((state) => ({ orders: state.orders.map((order) => (order.id === id ? { ...order, status } : order)) }));
        toast.success('Order status updated');
      },

      toggleUserBlock: (id) => {
        if (get().authUser?.id === id) {
          toast.error('You cannot block your own active admin account');
          return;
        }
        set((state) => ({
          users: state.users.map((user) => (user.id === id ? { ...user, blocked: !user.blocked } : user)),
        }));
        toast.success('User status updated');
      },

      cartTotals: () => cartTotals(get().cart),
    }),
    {
      name: 'luxemarket-store',
      partialize: (state) => ({
        products: state.products,
        users: state.users,
        authUser: state.authUser,
        cart: state.cart,
        wishlist: state.wishlist,
        orders: state.orders,
      }),
    },
  ),
);
