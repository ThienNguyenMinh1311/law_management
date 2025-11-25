import React from 'react';
import { Folder, FileText, Download, MoreVertical, Search, UploadCloud, Clock } from 'lucide-react';
import { Button } from '../ui/Button';

export const DocumentRepo: React.FC = () => {
  const categories = [
    { name: 'Hợp đồng', count: 124, color: 'text-blue-500', bg: 'bg-blue-50' },
    { name: 'Văn bản tố tụng', count: 85, color: 'text-red-500', bg: 'bg-red-50' },
    { name: 'Hồ sơ khách hàng', count: 243, color: 'text-green-500', bg: 'bg-green-50' },
    { name: 'Bằng chứng', count: 56, color: 'text-amber-500', bg: 'bg-amber-50' },
  ];

  const recentFiles = [
    { name: 'Hop_dong_lao_dong_2024.pdf', size: '2.4 MB', updated: '2 giờ trước', type: 'PDF' },
    { name: 'Ban_an_so_12_HSPT.docx', size: '156 KB', updated: '5 giờ trước', type: 'DOCX' },
    { name: 'Bang_chung_vu_an_A.jpg', size: '4.1 MB', updated: '1 ngày trước', type: 'IMG' },
    { name: 'Tu_van_phap_ly_B.pdf', size: '1.2 MB', updated: '2 ngày trước', type: 'PDF' },
  ];

  return (
    <div className="space-y-8">
      {/* Header & Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <div key={cat.name} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
            <div className="flex items-start justify-between">
              <div className={`p-3 rounded-lg ${cat.bg}`}>
                <Folder className={`w-6 h-6 ${cat.color}`} />
              </div>
              <span className="text-xs font-medium text-gray-400 group-hover:text-gray-600">Mở</span>
            </div>
            <div className="mt-4">
              <h3 className="font-semibold text-gray-900">{cat.name}</h3>
              <p className="text-sm text-gray-500">{cat.count} tệp tin</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 min-h-[500px]">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
          <h3 className="text-lg font-serif font-bold text-brand-900 flex items-center gap-2">
            <Clock size={20} className="text-brand-500" />
            Tài liệu gần đây
          </h3>
          <div className="flex gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                    type="text" 
                    placeholder="Tìm kiếm tài liệu..." 
                    className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/10"
                />
            </div>
            <Button className="shrink-0">
                <UploadCloud size={18} className="mr-2" /> Tải lên
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Tên tệp</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Loại</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Kích thước</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Cập nhật</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-400 uppercase"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentFiles.map((file, idx) => (
                <tr key={idx} className="group hover:bg-brand-50/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gray-100 rounded text-gray-500">
                        <FileText size={16} />
                      </div>
                      <span className="text-sm font-medium text-gray-700 group-hover:text-brand-700">{file.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs font-bold px-2 py-1 rounded bg-gray-100 text-gray-600">{file.type}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">{file.size}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{file.updated}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 text-gray-400 hover:text-brand-600 hover:bg-brand-50 rounded">
                            <Download size={16} />
                        </button>
                        <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded">
                            <MoreVertical size={16} />
                        </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-400">Hiển thị 4 trên 1,245 tài liệu</p>
            <button className="mt-2 text-sm text-brand-600 hover:text-brand-800 font-medium hover:underline">Xem tất cả tài liệu</button>
        </div>
      </div>
    </div>
  );
};