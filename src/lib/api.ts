const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

export interface ProyekPayload {
  nama_proyek: string;
  deskripsi: string;
  tanggal_mulai: string;
  tanggal_selesai: string;
  metodologi: 'Scrum' | 'Kanban';
}

export interface AplikasiPayload {
  id_proyek: number;
  nama_aplikasi: string;
  deskripsi: string;
  tanggal_mulai: string;
  tanggal_selesai: string;
  status: 'Aktif' | 'Pending' | 'Selesai';
  qa_aplikasi?: number | null;
}

export interface AnggotaTimPayload {
  id_karyawan: number;
  proyek_role: 'Technical_Leader' | 'Member' | 'QA';
}

export const kpiApi = {
  // Proyek API
  createProyek: async (data: ProyekPayload) => {
    const response = await fetch(`${API_BASE_URL}/proyek/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || 'Failed to create proyek');
    }

    return response.json();
  },

  getProyek: async () => {
    const response = await fetch(`${API_BASE_URL}/proyek/`);
    if (!response.ok) {
      throw new Error('Failed to fetch proyek');
    }
    return response.json();
  },

  updateProyek: async (id_proyek: number, data: Partial<ProyekPayload> & { status?: string }) => {
    const response = await fetch(`${API_BASE_URL}/proyek/${id_proyek}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || 'Failed to update proyek');
    }

    return response.json();
  },

  // Aplikasi API
  createAplikasi: async (data: AplikasiPayload) => {
    const response = await fetch(`${API_BASE_URL}/aplikasi/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || 'Failed to create aplikasi');
    }

    return response.json();
  },

  getAplikasiByProyek: async (id_proyek: number) => {
    const response = await fetch(`${API_BASE_URL}/aplikasi/proyek/${id_proyek}`);
    if (!response.ok) {
      throw new Error('Failed to fetch aplikasi');
    }
    return response.json();
  },

  updateAplikasi: async (id_aplikasi: number, data: Partial<AplikasiPayload> & { status?: string }) => {
    const response = await fetch(`${API_BASE_URL}/aplikasi/${id_aplikasi}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || 'Failed to update aplikasi');
    }

    return response.json();
  },

  assignTimProyek: async (id_proyek: number, data: { anggota: AnggotaTimPayload[] }) => {
    const response = await fetch(`${API_BASE_URL}/proyek/${id_proyek}/tim`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || 'Failed to assign team');
    }

    return response.json();
  }
};
