import { User } from '../types';

export const exportToCSV = (data: User[], filename: string) => {
  const headers = [
    'ID', 'ID Recarga', 'Nombre', 'Documento', 'Teléfono', 'País', 'Saldo', 'Moneda', 
    'Estado', 'Fecha Registro', 'Nivel KYC', 'Nivel VIP', 'Equipo Favorito'
  ];

  const rows = data.map(user => [
    user.id,
    user.rechargeId,
    user.name,
    user.documentId,
    user.phone,
    user.country,
    user.balance,
    user.currency,
    user.status,
    new Date(user.registrationDate).toLocaleDateString(),
    user.kycLevel,
    user.vipLevel,
    user.favoriteTeam
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};