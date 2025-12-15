import { User, UserStatus, Country, Currency } from '../types';

const TEAMS_GT = ['Comunicaciones', 'Municipal', 'Antigua GFC', 'Xelajú MC'];
const TEAMS_DO = ['Tigres del Licey', 'Águilas Cibaeñas', 'Leones del Escogido', 'Estrellas Orientales'];

export const generateMockUsers = (count: number): User[] => {
  const users: User[] = [];
  
  for (let i = 0; i < count; i++) {
    const isGT = Math.random() > 0.4; // 60% chance of GT, 40% DO
    const country = isGT ? Country.GT : Country.DO;
    const currency = isGT ? Currency.GTQ : Currency.DOP;
    const teamList = isGT ? TEAMS_GT : TEAMS_DO;
    const phonePrefix = isGT ? '+502' : '+1';
    
    // Random dates
    const today = new Date();
    const regDate = new Date(today.getTime() - Math.random() * 10000000000);
    const verDate = Math.random() > 0.3 ? new Date(regDate.getTime() + Math.random() * 500000000) : null;
    const accessDate = new Date(today.getTime() - Math.random() * 86400000 * 5);

    users.push({
      id: 1000 + i,
      rechargeId: Math.random().toString(36).substring(7).toUpperCase() + Math.floor(Math.random() * 10000),
      name: isGT ? `Usuario GT ${i + 1}` : `Usuario DO ${i + 1}`, // Simplified names for mock
      documentId: isGT ? `${Math.floor(Math.random() * 10000)} ${Math.floor(Math.random() * 10000)}` : `${Math.floor(Math.random() * 100)}-${Math.floor(Math.random() * 1000000)}-${Math.floor(Math.random() * 10)}`,
      phone: `${phonePrefix} ${Math.floor(Math.random() * 100000000)}`,
      balance: parseFloat((Math.random() * 5000).toFixed(2)),
      currency: currency,
      registrationDate: regDate.toISOString(),
      kycLevel: Math.floor(Math.random() * 4), // 0-3
      verificationDate: verDate ? verDate.toISOString() : null,
      vipLevel: ['Ninguno', 'Bronce', 'Plata', 'Oro', 'Diamante'][Math.floor(Math.random() * 5)],
      lastAccess: accessDate.toISOString(),
      favoriteTeam: teamList[Math.floor(Math.random() * teamList.length)],
      gender: Math.random() > 0.5 ? 'Masculino' : Math.random() > 0.5 ? 'Femenino' : 'Prefiere no decirlo',
      country: country,
      status: Math.random() > 0.9 ? UserStatus.SUSPENDED : UserStatus.ACTIVE,
      email: `user${i}@example.com`
    });
  }
  return users;
};

export const MOCK_USERS = generateMockUsers(50);