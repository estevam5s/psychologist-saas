export type Appointment = {
  id: string;
  time: string;
  date: string;
  patient: string;
  initials: string;
  type: 'Presencial' | 'Online';
  status: 'Confirmado' | 'Pendente' | 'Cancelado';
  duration: string;
  notes?: string;
};

export const appointments: Appointment[] = [
  { id: 'a1', time: '09:00', date: 'Hoje', patient: 'Ana Souza', initials: 'AS', type: 'Presencial', status: 'Confirmado', duration: '50min' },
  { id: 'a2', time: '10:30', date: 'Hoje', patient: 'Carlos Lima', initials: 'CL', type: 'Online', status: 'Confirmado', duration: '50min' },
  { id: 'a3', time: '14:00', date: 'Hoje', patient: 'Júlia Reis', initials: 'JR', type: 'Presencial', status: 'Pendente', duration: '50min' },
  { id: 'a4', time: '16:00', date: 'Hoje', patient: 'Pedro Alves', initials: 'PA', type: 'Online', status: 'Confirmado', duration: '50min' },
  { id: 'a5', time: '17:30', date: 'Hoje', patient: 'Marina Dias', initials: 'MD', type: 'Presencial', status: 'Pendente', duration: '50min' },
  { id: 'a6', time: '09:00', date: 'Amanhã', patient: 'Bruno Castro', initials: 'BC', type: 'Online', status: 'Confirmado', duration: '50min' },
  { id: 'a7', time: '11:00', date: 'Amanhã', patient: 'Helena Maia', initials: 'HM', type: 'Presencial', status: 'Confirmado', duration: '50min' },
  { id: 'a8', time: '15:00', date: 'Amanhã', patient: 'Rafael Torres', initials: 'RT', type: 'Online', status: 'Pendente', duration: '50min' },
];

export type Patient = {
  id: string;
  name: string;
  initials: string;
  email: string;
  phone: string;
  sessions: number;
  lastSession: string;
  status: 'Ativo' | 'Inativo' | 'Em tratamento';
  plan: 'Particular' | 'Convênio';
  age: number;
};

export const patients: Patient[] = [
  { id: 'p1', name: 'Ana Souza', initials: 'AS', email: 'ana.souza@email.com', phone: '(11) 98765-4321', sessions: 24, lastSession: '2026-07-12', status: 'Em tratamento', plan: 'Particular', age: 34 },
  { id: 'p2', name: 'Carlos Lima', initials: 'CL', email: 'carlos.lima@email.com', phone: '(11) 97654-3210', sessions: 12, lastSession: '2026-07-15', status: 'Ativo', plan: 'Convênio', age: 41 },
  { id: 'p3', name: 'Júlia Reis', initials: 'JR', email: 'julia.reis@email.com', phone: '(21) 98765-1234', sessions: 8, lastSession: '2026-07-10', status: 'Em tratamento', plan: 'Particular', age: 28 },
  { id: 'p4', name: 'Pedro Alves', initials: 'PA', email: 'pedro.alves@email.com', phone: '(31) 98765-5678', sessions: 36, lastSession: '2026-07-14', status: 'Ativo', plan: 'Particular', age: 52 },
  { id: 'p5', name: 'Marina Dias', initials: 'MD', email: 'marina.dias@email.com', phone: '(11) 95555-4321', sessions: 4, lastSession: '2026-07-08', status: 'Em tratamento', plan: 'Convênio', age: 23 },
  { id: 'p6', name: 'Bruno Castro', initials: 'BC', email: 'bruno.castro@email.com', phone: '(11) 94444-4321', sessions: 18, lastSession: '2026-06-30', status: 'Inativo', plan: 'Particular', age: 37 },
  { id: 'p7', name: 'Helena Maia', initials: 'HM', email: 'helena.maia@email.com', phone: '(85) 98765-9999', sessions: 15, lastSession: '2026-07-16', status: 'Ativo', plan: 'Convênio', age: 45 },
  { id: 'p8', name: 'Rafael Torres', initials: 'RT', email: 'rafael.torres@email.com', phone: '(51) 98765-0000', sessions: 6, lastSession: '2026-07-11', status: 'Em tratamento', plan: 'Particular', age: 30 },
];

export type Transaction = {
  id: string;
  description: string;
  patient: string;
  date: string;
  amount: number;
  method: 'PIX' | 'Cartão' | 'Boleto' | 'Dinheiro';
  status: 'Pago' | 'Pendente' | 'Atrasado';
};

export const transactions: Transaction[] = [
  { id: 't1', description: 'Sessão 50min', patient: 'Ana Souza', date: '2026-07-12', amount: 250, method: 'PIX', status: 'Pago' },
  { id: 't2', description: 'Sessão 50min', patient: 'Carlos Lima', date: '2026-07-15', amount: 220, method: 'Cartão', status: 'Pago' },
  { id: 't3', description: 'Sessão 50min', patient: 'Júlia Reis', date: '2026-07-10', amount: 250, method: 'PIX', status: 'Pendente' },
  { id: 't4', description: 'Sessão 50min', patient: 'Pedro Alves', date: '2026-07-14', amount: 280, method: 'Boleto', status: 'Pago' },
  { id: 't5', description: 'Sessão 50min', patient: 'Marina Dias', date: '2026-07-08', amount: 200, method: 'Dinheiro', status: 'Atrasado' },
  { id: 't6', description: 'Sessão 50min', patient: 'Helena Maia', date: '2026-07-16', amount: 250, method: 'PIX', status: 'Pago' },
  { id: 't7', description: 'Sessão 50min', patient: 'Rafael Torres', date: '2026-07-11', amount: 220, method: 'Cartão', status: 'Pendente' },
];

export type Session = {
  id: string;
  patient: string;
  initials: string;
  date: string;
  time: string;
  modality: 'Online' | 'Presencial';
  status: 'Realizada' | 'Agendada' | 'Cancelada';
  duration: string;
};

export const sessions: Session[] = [
  { id: 's1', patient: 'Ana Souza', initials: 'AS', date: '2026-07-12', time: '09:00', modality: 'Presencial', status: 'Realizada', duration: '50min' },
  { id: 's2', patient: 'Carlos Lima', initials: 'CL', date: '2026-07-15', time: '10:30', modality: 'Online', status: 'Realizada', duration: '50min' },
  { id: 's3', patient: 'Júlia Reis', initials: 'JR', date: '2026-07-10', time: '14:00', modality: 'Presencial', status: 'Realizada', duration: '50min' },
  { id: 's4', patient: 'Pedro Alves', initials: 'PA', date: '2026-07-14', time: '16:00', modality: 'Online', status: 'Realizada', duration: '50min' },
  { id: 's5', patient: 'Marina Dias', initials: 'MD', date: '2026-07-19', time: '17:30', modality: 'Presencial', status: 'Agendada', duration: '50min' },
  { id: 's6', patient: 'Bruno Castro', initials: 'BC', date: '2026-07-20', time: '09:00', modality: 'Online', status: 'Agendada', duration: '50min' },
];

export type ChartPoint = { label: string; value: number };

export const revenueChart: ChartPoint[] = [
  { label: 'Jan', value: 28 },
  { label: 'Fev', value: 35 },
  { label: 'Mar', value: 31 },
  { label: 'Abr', value: 42 },
  { label: 'Mai', value: 38 },
  { label: 'Jun', value: 49 },
  { label: 'Jul', value: 55 },
  { label: 'Ago', value: 61 },
];

export const sessionsChart: ChartPoint[] = [
  { label: 'Seg', value: 6 },
  { label: 'Ter', value: 8 },
  { label: 'Qua', value: 7 },
  { label: 'Qui', value: 9 },
  { label: 'Sex', value: 8 },
  { label: 'Sáb', value: 4 },
];

export const kpis = {
  revenue: { value: 'R$ 38.920', trend: '+22%', label: 'Faturamento (mês)' },
  sessions: { value: '184', trend: '+8%', label: 'Sessões (mês)' },
  patients: { value: '142', trend: '+12', label: 'Pacientes ativos' },
  retention: { value: '88%', trend: '+4%', label: 'Retenção' },
  occupancy: { value: '92%', trend: '+6%', label: 'Ocupação da agenda' },
  noShows: { value: '3,2%', trend: '-1,4%', label: 'Taxa de faltas' },
};

export type ProntuarioEntry = {
  id: string;
  date: string;
  patient: string;
  type: 'Evolução' | 'Anamnese' | 'Prescrição' | 'Documento';
  summary: string;
};

export const prontuarioEntries: ProntuarioEntry[] = [
  { id: 'pr1', date: '2026-07-12', patient: 'Ana Souza', type: 'Evolução', summary: 'Paciente relata melhora na gestão da ansiedade. Segue com técnicas de respiração e registro de pensamentos.' },
  { id: 'pr2', date: '2026-07-10', patient: 'Júlia Reis', type: 'Anamnese', summary: 'Primeira sessão. Histórico de episódios depressivos recorrentes. Queixa principal: dificuldade de sono.' },
  { id: 'pr3', date: '2026-07-15', patient: 'Carlos Lima', type: 'Prescrição', summary: 'Encaminhamento para avaliação psiquiátrica. Receita de encaminhamento assinada digitalmente.' },
  { id: 'pr4', date: '2026-07-14', patient: 'Pedro Alves', type: 'Evolução', summary: 'Trabalho continuado com TCC. Pacente demonstra avanço na exposição gradual a situações de evitação.' },
  { id: 'pr5', date: '2026-07-08', patient: 'Marina Dias', type: 'Documento', summary: 'Termo de consentimento para atendimento online assinado.' },
];
