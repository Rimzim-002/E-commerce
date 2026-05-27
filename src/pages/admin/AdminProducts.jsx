import { yupResolver } from '@hookform/resolvers/yup';
import { Edit, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import Button from '../../components/common/Button';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Input from '../../components/common/Input';
import Modal from '../../components/common/Modal';
import { CATEGORIES } from '../../constants/app';
import { useStore } from '../../store/useStore';
import { currency } from '../../utils/formatters';
import { productSchema } from '../../validations/schemas';

const defaults = { name: '', category: 'Electronics', price: 99, oldPrice: 129, discount: 10, rating: 4.5, reviews: 0, stock: 20, image: '', description: '' };

export default function AdminProducts() {
  const products = useStore((state) => state.products);
  const addProduct = useStore((state) => state.addProduct);
  const updateProduct = useStore((state) => state.updateProduct);
  const deleteProduct = useStore((state) => state.deleteProduct);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm({ resolver: yupResolver(productSchema), defaultValues: defaults });
  const image = watch('image');

  const openForm = (product = null) => {
    setEditing(product || {});
    reset(product || defaults);
  };
  const submit = (data) => {
    editing?.id ? updateProduct(editing.id, data) : addProduct(data);
    setEditing(null);
  };

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setValue('image', reader.result, { shouldDirty: true, shouldValidate: true });
    };
    reader.readAsDataURL(file);
  };

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><div><p className="font-bold text-brand">Catalog</p><h1 className="text-3xl font-black text-ink sm:text-4xl">Product management</h1></div><Button onClick={() => openForm()}><Plus size={18} /> Add product</Button></div>
      <div className="panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead className="bg-slate-50 text-slate-500"><tr><th className="p-4">Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Rating</th><th className="text-right pr-4">Actions</th></tr></thead>
            <tbody>{products.map((product) => <tr key={product.id} className="border-t border-slate-100">
              <td className="p-4"><div className="flex items-center gap-3"><img src={product.image} alt="" className="h-14 w-14 rounded-lg object-cover" /><strong>{product.name}</strong></div></td><td>{product.category}</td><td className="font-bold">{currency(product.price)}</td><td>{product.stock}</td><td>{product.rating}</td>
              <td className="pr-4 text-right"><button onClick={() => openForm(product)} className="mr-2 rounded-lg bg-slate-100 p-2"><Edit size={17} /></button><button onClick={() => setDeleting(product)} className="rounded-lg bg-red-50 p-2 text-red-600"><Trash2 size={17} /></button></td>
            </tr>)}</tbody>
          </table>
        </div>
      </div>
      <Modal open={Boolean(editing)} title={editing?.id ? 'Edit product' : 'Add product'} onClose={() => setEditing(null)} size="max-w-4xl">
        <form onSubmit={handleSubmit(submit)} className="grid gap-5 lg:grid-cols-[1fr_260px]">
          <div className="grid gap-4 md:grid-cols-2">
            <Input label="Product name" error={errors.name?.message} {...register('name')} />
            <label><span className="label">Category</span><select className="input" {...register('category')}>{CATEGORIES.filter((c) => c !== 'All').map((c) => <option key={c}>{c}</option>)}</select></label>
            <Input label="Price" type="number" error={errors.price?.message} {...register('price')} />
            <Input label="Old price" type="number" error={errors.oldPrice?.message} {...register('oldPrice')} />
            <Input label="Discount" type="number" error={errors.discount?.message} {...register('discount')} />
            <Input label="Rating" type="number" step="0.1" error={errors.rating?.message} {...register('rating')} />
            <Input label="Stock" type="number" error={errors.stock?.message} {...register('stock')} />
            <Input label="Reviews" type="number" {...register('reviews')} />
            <Input label="Image URL" className="md:col-span-2" error={errors.image?.message} {...register('image')} />
            <label className="md:col-span-2"><span className="label">Description</span><textarea className="input min-h-28" {...register('description')} />{errors.description && <span className="mt-1 block text-xs font-medium text-red-600">{errors.description.message}</span>}</label>
          </div>
          <div>
            <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-3"><img src={image || 'https://placehold.co/500x500?text=Preview'} alt="Preview" className="h-64 w-full rounded-lg object-cover" /></div>
            <label className="mt-3 block">
              <span className="label">Upload preview image</span>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="block w-full rounded-lg border border-slate-300 bg-white text-sm file:mr-4 file:border-0 file:bg-ink file:px-4 file:py-3 file:text-sm file:font-bold file:text-white" />
            </label>
            <Button type="submit" className="mt-4 w-full">Save product</Button>
          </div>
        </form>
      </Modal>
      <ConfirmDialog open={Boolean(deleting)} title="Delete product" message={`Delete ${deleting?.name}? This removes it from the local catalog.`} onCancel={() => setDeleting(null)} onConfirm={() => { deleteProduct(deleting.id); setDeleting(null); }} />
    </section>
  );
}
