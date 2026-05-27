import * as yup from 'yup';

const optionalNumber = (schema) =>
  schema.transform((value, originalValue) => (originalValue === '' || originalValue === null ? undefined : value));

export const loginSchema = yup.object({
  email: yup.string().email('Enter a valid email').required('Email is required'),
  password: yup.string().min(6, 'Minimum 6 characters').required('Password is required'),
});

export const registerSchema = loginSchema.shape({
  name: yup.string().min(2, 'Name is too short').required('Name is required'),
  phone: yup.string().min(8, 'Enter a valid phone').required('Phone is required'),
});

export const checkoutSchema = yup.object({
  name: yup.string().required('Full name is required'),
  email: yup.string().email('Enter a valid email').required('Email is required'),
  phone: yup.string().required('Phone is required'),
  address: yup.string().min(8, 'Address is too short').required('Address is required'),
  city: yup.string().required('City is required'),
  country: yup.string().required('Country is required'),
  postalCode: yup.string().required('Postal code is required'),
});

export const productSchema = yup.object({
  name: yup.string().required('Product name is required'),
  category: yup.string().required('Category is required'),
  price: optionalNumber(yup.number()).positive('Price must be positive').required('Price is required'),
  oldPrice: optionalNumber(yup.number()).positive('Old price must be positive'),
  discount: optionalNumber(yup.number()).min(0).max(90),
  rating: optionalNumber(yup.number()).min(1).max(5),
  stock: optionalNumber(yup.number()).min(0).required('Stock is required'),
  image: yup
    .string()
    .test('image-source', 'Use a valid image URL or uploaded image', (value) => {
      if (!value) return false;
      return yup.string().url().isValidSync(value) || value.startsWith('data:image/');
    })
    .required('Image URL is required'),
  description: yup.string().min(20, 'Description is too short').required('Description is required'),
});
