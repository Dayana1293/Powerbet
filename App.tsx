import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Download, 
  Filter, 
  MoreHorizontal, 
  ChevronDown, 
  User as UserIcon,
  Calendar,
  CreditCard,
  Shield,
  MapPin,
  RefreshCw
} from 'lucide-react';
import { MOCK_USERS } from './utils/mockData';
import { User, UserStatus, FilterState, Country, SortField, SortOrder } from './types';
import { Badge } from './components/Badge';
import { exportToCSV } from './utils/export';

const App: React.FC = () => {
  // State
  const [users] = useState<User[]>(MOCK_USERS);
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    country: '',
    status: '',
    vipLevel: '',
    kycLevel: ''
  });
  const [sortField, setSortField] = useState<SortField>('registrationDate');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  // Derived State (Filtering & Sorting)
  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchesSearch = 
        user.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        user.email.toLowerCase().includes(filters.search.toLowerCase()) ||
        user.id.toString().includes(filters.search) ||
        user.rechargeId.toLowerCase().includes(filters.search.toLowerCase()) ||
        user.documentId.includes(filters.search);

      const matchesCountry = filters.country ? user.country === filters.country : true;
      const matchesStatus = filters.status ? user.status === filters.status : true;
      const matchesVip = filters.vipLevel ? user.vipLevel === filters.vipLevel : true;
      const matchesKyc = filters.kycLevel ? user.kycLevel.toString() === filters.kycLevel : true;

      return matchesSearch && matchesCountry && matchesStatus && matchesVip && matchesKyc;
    }).sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];
      
      if (aValue === null || bValue === null) return 0;
      
      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }, [users, filters, sortField, sortOrder]);

  // Handlers
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const handleExport = () => {
    exportToCSV(filteredUsers, `usuarios-powerbet-${new Date().toISOString().split('T')[0]}.csv`);
  };

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('es-GT', { style: 'currency', currency: currency }).format(amount);
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('es-ES', { 
      day: '2-digit', 
      month: 'short', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Navigation */}
      <nav className="bg-[#2D0F55] text-white px-6 py-4 shadow-md z-10">
        <div className="flex justify-between items-center max-w-[1920px] mx-auto w-full">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold tracking-tight italic">POWERBET</h1>
            <div className="h-6 w-px bg-white/20 mx-2"></div>
            <span className="text-sm font-light text-white/80">Gestión de Usuarios</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg text-sm hover:bg-white/20 cursor-pointer transition">
              <span className="w-2 h-2 rounded-full bg-green-400"></span>
              <span>Sistema Operativo</span>
            </div>
            <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center font-bold text-xs border border-white/30">
              AD
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-hidden max-w-[1920px] mx-auto w-full flex flex-col">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <UserIcon className="w-6 h-6 text-purple-700" />
              Base de Usuarios
            </h2>
            <p className="text-gray-500 mt-1">
              Visualiza y administra todos los registros de Guatemala y República Dominicana.
            </p>
          </div>
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-lg shadow-sm transition font-medium text-sm"
          >
            <Download className="w-4 h-4" />
            Exportar CSV
          </button>
        </div>

        {/* Filter Toolbar */}
        <div className="bg-white p-4 rounded-t-xl border border-gray-200 shadow-sm flex flex-col lg:flex-row gap-4 items-center justify-between z-10">
          
          {/* Search */}
          <div className="relative w-full lg:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Buscar por ID, nombre, documento..." 
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition"
              value={filters.search}
              onChange={(e) => setFilters({...filters, search: e.target.value})}
            />
          </div>

          {/* Categorical Filters */}
          <div className="flex flex-wrap gap-2 w-full lg:w-auto items-center">
            <div className="flex items-center gap-2 text-gray-500 text-sm mr-2">
              <Filter className="w-4 h-4" />
              <span>Filtros:</span>
            </div>
            
            <select 
              className="px-3 py-2 border border-gray-700 rounded-lg text-sm bg-black text-white focus:ring-purple-500 outline-none"
              value={filters.country}
              onChange={(e) => setFilters({...filters, country: e.target.value})}
            >
              <option value="">Todos los Países</option>
              <option value={Country.GT}>🇬🇹 Guatemala</option>
              <option value={Country.DO}>🇩🇴 Rep. Dominicana</option>
            </select>

            <select 
              className="px-3 py-2 border border-gray-700 rounded-lg text-sm bg-black text-white focus:ring-purple-500 outline-none"
              value={filters.status}
              onChange={(e) => setFilters({...filters, status: e.target.value})}
            >
              <option value="">Todos los Estados</option>
              <option value={UserStatus.ACTIVE}>Activo</option>
              <option value={UserStatus.SUSPENDED}>Suspendido</option>
            </select>

            <select 
              className="px-3 py-2 border border-gray-700 rounded-lg text-sm bg-black text-white focus:ring-purple-500 outline-none"
              value={filters.vipLevel}
              onChange={(e) => setFilters({...filters, vipLevel: e.target.value})}
            >
              <option value="">Nivel VIP</option>
              <option value="Bronce">Bronce</option>
              <option value="Plata">Plata</option>
              <option value="Oro">Oro</option>
            </select>
          </div>
        </div>

        {/* Data Table Container */}
        <div className="bg-white border-x border-b border-gray-200 shadow-sm rounded-b-xl overflow-hidden flex-1 flex flex-col relative">
          <div className="overflow-x-auto custom-scrollbar flex-1">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200 sticky top-0 z-10 shadow-sm">
                <tr>
                  <th className="px-6 py-4 sticky left-0 bg-gray-50 z-20 cursor-pointer hover:bg-gray-100" onClick={() => handleSort('id')}>
                    <div className="flex items-center gap-1">ID <ChevronDown className={`w-3 h-3 ${sortField === 'id' ? 'text-purple-600' : 'text-gray-400'}`} /></div>
                  </th>
                  <th className="px-6 py-4">ID Recarga</th>
                  <th className="px-6 py-4 cursor-pointer hover:bg-gray-100" onClick={() => handleSort('name')}>
                    <div className="flex items-center gap-1">Nombre <ChevronDown className={`w-3 h-3 ${sortField === 'name' ? 'text-purple-600' : 'text-gray-400'}`} /></div>
                  </th>
                  <th className="px-6 py-4">Documento</th>
                  <th className="px-6 py-4">Teléfono</th>
                  <th className="px-6 py-4">País</th>
                  <th className="px-6 py-4 text-right cursor-pointer hover:bg-gray-100" onClick={() => handleSort('balance')}>
                    <div className="flex items-center justify-end gap-1">Saldo <ChevronDown className={`w-3 h-3 ${sortField === 'balance' ? 'text-purple-600' : 'text-gray-400'}`} /></div>
                  </th>
                  <th className="px-6 py-4">Estado</th>
                  <th className="px-6 py-4 cursor-pointer hover:bg-gray-100" onClick={() => handleSort('registrationDate')}>
                    <div className="flex items-center gap-1">Registro <ChevronDown className={`w-3 h-3 ${sortField === 'registrationDate' ? 'text-purple-600' : 'text-gray-400'}`} /></div>
                  </th>
                  <th className="px-6 py-4 text-center">Nivel KYC</th>
                  <th className="px-6 py-4">VIP</th>
                  <th className="px-6 py-4">Equipo Fav.</th>
                  <th className="px-6 py-4">Ultimo Acceso</th>
                  <th className="px-6 py-4 sticky right-0 bg-gray-50 z-20 shadow-[-4px_0_12px_-4px_rgba(0,0,0,0.1)]">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-purple-50/30 transition-colors group">
                      <td className="px-6 py-4 font-medium text-purple-700 sticky left-0 bg-white group-hover:bg-purple-50/30 z-10 border-r border-transparent group-hover:border-purple-100">
                        #{user.id}
                      </td>
                      <td className="px-6 py-4 text-gray-500 font-mono text-xs">{user.rechargeId}</td>
                      <td className="px-6 py-4 font-medium text-gray-900">
                        <div className="flex flex-col">
                          <span>{user.name}</span>
                          <span className="text-xs text-gray-400 font-normal">{user.email}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600 flex items-center gap-2">
                        <CreditCard className="w-3 h-3 text-gray-400" />
                        {user.documentId}
                      </td>
                      <td className="px-6 py-4 text-gray-600">{user.phone}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="text-base">{user.country === Country.GT ? '🇬🇹' : '🇩🇴'}</span>
                          <span className="text-gray-700">{user.country === Country.GT ? 'GT' : 'DO'}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right font-medium text-gray-900">
                        {formatCurrency(user.balance, user.currency)}
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant={user.status === UserStatus.ACTIVE ? 'success' : 'danger'}>
                          {user.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-gray-500 text-xs">
                         <div className="flex items-center gap-1.5">
                            <Calendar className="w-3 h-3 text-gray-400" />
                            {formatDate(user.registrationDate)}
                         </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-50 text-blue-700 font-bold text-xs border border-blue-100">
                          {user.kycLevel}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant="purple">{user.vipLevel}</Badge>
                      </td>
                      <td className="px-6 py-4 text-gray-600 text-xs">
                        {user.favoriteTeam}
                      </td>
                      <td className="px-6 py-4 text-gray-400 text-xs">
                        {formatDate(user.lastAccess)}
                      </td>
                      <td className="px-6 py-4 sticky right-0 bg-white group-hover:bg-purple-50/30 z-10 text-right shadow-[-4px_0_12px_-4px_rgba(0,0,0,0.05)] border-l border-transparent group-hover:border-purple-100">
                        <button className="text-gray-400 hover:text-purple-600 p-1.5 hover:bg-purple-100 rounded-md transition">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={14} className="px-6 py-12 text-center text-gray-500">
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                          <Search className="w-6 h-6 text-gray-400" />
                        </div>
                        <p className="font-medium">No se encontraron usuarios</p>
                        <p className="text-sm">Intenta ajustar los filtros de búsqueda.</p>
                        <button 
                          onClick={() => setFilters({ search: '', country: '', status: '', vipLevel: '', kycLevel: '' })}
                          className="mt-2 text-purple-600 hover:text-purple-800 text-sm font-medium flex items-center gap-1"
                        >
                          <RefreshCw className="w-3 h-3" /> Limpiar filtros
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          {/* Footer / Pagination Mockup */}
          <div className="bg-white border-t border-gray-200 px-6 py-4 flex items-center justify-between">
             <span className="text-sm text-gray-500">
               Mostrando {filteredUsers.length} de {users.length} resultados
             </span>
             <div className="flex gap-2">
               <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50" disabled>Anterior</button>
               <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 bg-purple-50 text-purple-700 border-purple-200 font-medium">1</button>
               <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50">2</button>
               <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50">3</button>
               <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50">Siguiente</button>
             </div>
          </div>
        </div>
        
        {/* Helper Note for Proposing Columns */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-lg text-sm text-blue-800">
            <h4 className="font-bold flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4" /> 
                Propuesta de Columnas para GT/DO
            </h4>
            <ul className="list-disc list-inside space-y-1 text-blue-700">
                <li><strong>País (Country):</strong> Crucial para diferenciar normativas y marketing.</li>
                <li><strong>Moneda (Currency):</strong> GTQ para Guatemala, DOP para Dominicana.</li>
                <li><strong>Método de Depósito Preferido:</strong> (Ej: Tigo Money en GT, Banreservas en DO).</li>
                <li><strong>Provincia/Departamento:</strong> Para segmentación geográfica (Ej: Petén vs Cibao).</li>
                <li><strong>Tipo de Documento:</strong> DPI (GT) vs Cédula (DO) para validaciones de KYC.</li>
            </ul>
        </div>
      </main>
    </div>
  );
};

export default App;