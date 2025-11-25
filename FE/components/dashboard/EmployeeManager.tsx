import React, { useState } from 'react';
import { Plus, Search, MoreHorizontal, Briefcase, Trash2, Edit2, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';

// Mock Data
interface Employee {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  status: 'active' | 'inactive';
  workspaces: string[];
}

const initialEmployees: Employee[] = [
  { id: '1', name: 'Nguyễn Văn A', role: 'Luật sư cao cấp', email: 'a.nguyen@lexguard.com', phone: '0901234567', status: 'active', workspaces: ['Hình sự', 'Dân sự'] },
  { id: '2', name: 'Trần Thị B', role: 'Chuyên viên pháp lý', email: 'b.tran@lexguard.com', phone: '0909876543', status: 'active', workspaces: ['Hành chính'] },
  { id: '3', name: 'Lê Hoàng C', role: 'Thực tập sinh', email: 'c.le@lexguard.com', phone: '0912345678', status: 'inactive', workspaces: [] },
];

export const EmployeeManager: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [isWorkspaceModalOpen, setIsWorkspaceModalOpen] = useState(false);
  const [selectedEmpId, setSelectedEmpId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Form states
  const [formData, setFormData] = useState({ name: '', role: 'Luật sư', email: '', phone: '' });
  const [newWorkspace, setNewWorkspace] = useState('');

  const handleOpenAdd = () => {
    setEditingEmployee(null);
    setFormData({ name: '', role: 'Luật sư', email: '', phone: '' });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (emp: Employee) => {
    setEditingEmployee(emp);
    setFormData({ name: emp.name, role: emp.role, email: emp.email, phone: emp.phone });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa nhân viên này không?')) {
      setEmployees(employees.filter(e => e.id !== id));
    }
  };

  const handleOpenWorkspace = (id: string) => {
    setSelectedEmpId(id);
    setNewWorkspace('');
    setIsWorkspaceModalOpen(true);
  }

  const handleSaveEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingEmployee) {
      setEmployees(employees.map(emp => 
        emp.id === editingEmployee.id ? { ...emp, ...formData } : emp
      ));
    } else {
      const newEmp: Employee = {
        id: Date.now().toString(),
        ...formData,
        status: 'active',
        workspaces: []
      };
      setEmployees([...employees, newEmp]);
    }
    setIsModalOpen(false);
  };

  const handleAddWorkspace = (e: React.FormEvent) => {
      e.preventDefault();
      if (selectedEmpId && newWorkspace) {
          setEmployees(employees.map(emp => 
            emp.id === selectedEmpId ? { ...emp, workspaces: [...emp.workspaces, newWorkspace] } : emp
          ));
          setIsWorkspaceModalOpen(false);
      }
  }

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text"
            placeholder="Tìm kiếm nhân viên..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button onClick={handleOpenAdd}>
          <Plus size={18} className="mr-2" /> Thêm nhân viên
        </Button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Nhân viên</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Liên hệ</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Trạng thái</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Workspace</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredEmployees.map((emp) => (
                <tr key={emp.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 flex-shrink-0 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold">
                        {emp.name.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{emp.name}</div>
                        <div className="text-sm text-gray-500">{emp.role}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col space-y-1">
                        <div className="flex items-center text-sm text-gray-500">
                            <Mail size={14} className="mr-2" /> {emp.email}
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                            <Phone size={14} className="mr-2" /> {emp.phone}
                        </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge variant={emp.status === 'active' ? 'green' : 'gray'}>
                      {emp.status === 'active' ? 'Đang hoạt động' : 'Tạm khóa'}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1.5">
                        {emp.workspaces.length > 0 ? (
                             emp.workspaces.map((ws, idx) => (
                                <span key={idx} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100">
                                    {ws}
                                </span>
                             ))
                        ) : (
                            <span className="text-xs text-gray-400 italic">Chưa có</span>
                        )}
                        <button 
                            onClick={() => handleOpenWorkspace(emp.id)}
                            className="p-0.5 rounded hover:bg-gray-200 text-gray-400 hover:text-brand-600 transition-colors" 
                            title="Thêm workspace"
                        >
                            <Plus size={14} />
                        </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end gap-2">
                        <button 
                            onClick={() => handleOpenWorkspace(emp.id)}
                            className="p-2 text-gray-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors"
                            title="Quản lý Workspace"
                        >
                            <Briefcase size={18} />
                        </button>
                        <button 
                            onClick={() => handleOpenEdit(emp)}
                            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Chỉnh sửa thông tin"
                        >
                            <Edit2 size={18} />
                        </button>
                        <button 
                            onClick={() => handleDelete(emp.id)}
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Xóa nhân viên"
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredEmployees.length === 0 && (
              <div className="p-8 text-center text-gray-500">
                  Không tìm thấy nhân viên nào.
              </div>
          )}
        </div>
      </div>

      {/* Modal Add/Edit Employee */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={editingEmployee ? "Chỉnh sửa nhân viên" : "Thêm nhân viên mới"}
      >
        <form onSubmit={handleSaveEmployee} className="space-y-4">
            <Input 
                label="Họ và tên" 
                value={formData.name} 
                onChange={e => setFormData({...formData, name: e.target.value})}
                required 
            />
            <div className="grid grid-cols-2 gap-4">
                <Input 
                    label="Email" 
                    type="email"
                    value={formData.email} 
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    required 
                />
                <Input 
                    label="Số điện thoại" 
                    value={formData.phone} 
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    required 
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Chức vụ</label>
                <select 
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10"
                    value={formData.role}
                    onChange={e => setFormData({...formData, role: e.target.value})}
                >
                    <option value="Luật sư cao cấp">Luật sư cao cấp</option>
                    <option value="Luật sư">Luật sư</option>
                    <option value="Chuyên viên pháp lý">Chuyên viên pháp lý</option>
                    <option value="Thực tập sinh">Thực tập sinh</option>
                    <option value="Thư ký">Thư ký</option>
                </select>
            </div>
            <div className="pt-4 flex justify-end gap-3">
                <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>Hủy bỏ</Button>
                <Button type="submit">{editingEmployee ? "Cập nhật" : "Thêm mới"}</Button>
            </div>
        </form>
      </Modal>

      {/* Modal Add Workspace */}
      <Modal
        isOpen={isWorkspaceModalOpen}
        onClose={() => setIsWorkspaceModalOpen(false)}
        title="Thêm Workspace"
      >
         <form onSubmit={handleAddWorkspace} className="space-y-4">
            <p className="text-sm text-gray-500">
                Thêm nhân viên vào một nhóm làm việc hoặc dự án cụ thể.
            </p>
            <Input 
                label="Tên Workspace / Dự án" 
                placeholder="Ví dụ: Vụ án Dân sự 2024"
                value={newWorkspace} 
                onChange={e => setNewWorkspace(e.target.value)}
                autoFocus
                required 
            />
             <div className="pt-4 flex justify-end gap-3">
                <Button type="button" variant="secondary" onClick={() => setIsWorkspaceModalOpen(false)}>Hủy bỏ</Button>
                <Button type="submit">Thêm Workspace</Button>
            </div>
         </form>
      </Modal>
    </div>
  );
};