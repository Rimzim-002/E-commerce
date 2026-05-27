import { Eye, Lock, Unlock } from 'lucide-react';
import { useState } from 'react';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import { useStore } from '../../store/useStore';

export default function AdminUsers() {
  const users = useStore((state) => state.users);
  const toggleUserBlock = useStore((state) => state.toggleUserBlock);
  const [selected, setSelected] = useState(null);
  const selectedUser = users.find((user) => user.id === selected?.id);

  return (
    <section>
      <div className="mb-6"><p className="font-bold text-brand">Customers</p><h1 className="text-3xl font-black text-ink sm:text-4xl">User management</h1></div>
      <div className="panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-slate-50 text-slate-500"><tr><th className="p-4">User</th><th>Role</th><th>Status</th><th>Phone</th><th className="text-right pr-4">Actions</th></tr></thead>
            <tbody>{users.map((user) => <tr key={user.id} className="border-t border-slate-100">
              <td className="p-4"><strong>{user.name}</strong><p className="text-slate-500">{user.email}</p></td><td className="capitalize">{user.role}</td><td><span className={`rounded-full px-3 py-1 font-bold ${user.blocked ? 'bg-red-50 text-red-600' : 'bg-teal-50 text-brand'}`}>{user.blocked ? 'Blocked' : 'Active'}</span></td><td>{user.phone}</td>
              <td className="pr-4 text-right"><button onClick={() => setSelected(user)} className="mr-2 rounded-lg bg-slate-100 p-2"><Eye size={17} /></button><button onClick={() => toggleUserBlock(user.id)} className="rounded-lg bg-slate-100 p-2">{user.blocked ? <Unlock size={17} /> : <Lock size={17} />}</button></td>
            </tr>)}</tbody>
          </table>
        </div>
      </div>
      <Modal open={Boolean(selectedUser)} title="User details" onClose={() => setSelected(null)} size="max-w-md">
        {selectedUser && <div className="space-y-3 text-sm"><p><strong>Name:</strong> {selectedUser.name}</p><p><strong>Email:</strong> {selectedUser.email}</p><p><strong>Phone:</strong> {selectedUser.phone}</p><p><strong>Role:</strong> {selectedUser.role}</p><p><strong>Status:</strong> {selectedUser.blocked ? 'Blocked' : 'Active'}</p><Button className="mt-3 w-full" variant={selectedUser.blocked ? 'primary' : 'danger'} onClick={() => toggleUserBlock(selectedUser.id)}>{selectedUser.blocked ? 'Unblock user' : 'Block user'}</Button></div>}
      </Modal>
    </section>
  );
}
