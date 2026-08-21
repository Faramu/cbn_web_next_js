import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { kpiApi } from '@/lib/api';
import type { Project, SDLCMethodology, ProjectStatus } from '@/types';

export function ProyekEditDialog({
  open,
  onOpenChange,
  project,
  onSuccess
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: Project | null;
  onSuccess: () => void;
}) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState('');
  const [deadline, setDeadline] = useState('');
  const [methodology, setMethodology] = useState<any>('');
  const [status, setStatus] = useState<any>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (project && open) {
      setName(project.name);
      setDescription(project.description || '');
      setStartDate(project.createdAt ? project.createdAt.split('T')[0] : '');
      setDeadline(project.deadline ? project.deadline.split('T')[0] : '');
      setMethodology(project.methodology);
      setStatus(project.status);
    }
  }, [project, open]);

  const handleUpdate = async () => {
    if (!project || !name || !methodology || !startDate || !deadline) return;
    try {
      setIsSubmitting(true);
      setError(null);
      await kpiApi.updateProyek(parseInt(project.id), {
        nama_proyek: name,
        deskripsi: description,
        tanggal_mulai: startDate,
        tanggal_selesai: deadline,
        metodologi: methodology === 'scrum' ? 'Scrum' : 'Kanban',
        status: status === 'planning' ? 'Pending' : status === 'active' ? 'Aktif' : 'Selesai'
      });
      onSuccess();
      onOpenChange(false);
    } catch (err: any) {
      setError(err.message || 'Gagal mengubah proyek.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Proyek</DialogTitle>
          <DialogDescription>Ubah detail proyek</DialogDescription>
        </DialogHeader>
        {error && <div className="text-red-500 text-sm mb-4">{error}</div>}
        <div className="space-y-4 py-4">
          <div className="space-y-1.5">
            <Label className="text-sm font-medium">Nama Proyek</Label>
            <Input placeholder="Nama proyek..." value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm font-medium">Deskripsi (Opsional)</Label>
            <Textarea placeholder="Deskripsi proyek..." className="h-20 resize-none text-sm" value={description} onChange={e => setDescription(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-sm font-medium">Tanggal Mulai</Label>
              <Input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm font-medium">Deadline (Selesai)</Label>
              <Input type="date" value={deadline} onChange={e => setDeadline(e.target.value)} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-sm font-medium">Metodologi</Label>
              <Select value={methodology} onValueChange={(v: any) => setMethodology(v)}>
                <SelectTrigger className="w-full text-sm"><SelectValue placeholder="Pilih metodologi" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="scrum">Scrum</SelectItem>
                  <SelectItem value="kanban">Kanban</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm font-medium">Status</Label>
              <Select value={status} onValueChange={(v: any) => setStatus(v)}>
                <SelectTrigger className="w-full text-sm"><SelectValue placeholder="Pilih status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="planning">Pending</SelectItem>
                  <SelectItem value="active">Aktif</SelectItem>
                  <SelectItem value="done">Selesai</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>Batal</Button>
          <Button onClick={handleUpdate} disabled={!name || !methodology || !startDate || !deadline || isSubmitting} className="bg-emerald-600 hover:bg-emerald-700 text-white">
            {isSubmitting ? 'Menyimpan...' : 'Simpan'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function AplikasiEditDialog({
  open,
  onOpenChange,
  aplikasi,
  project,
  onSuccess
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  aplikasi: any;
  project: Project | null;
  onSuccess: () => void;
}) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState('');
  const [deadline, setDeadline] = useState('');
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const minDate = project?.createdAt?.split('T')[0] || '';
  const maxDate = project?.deadline?.split('T')[0] || '';

  useEffect(() => {
    if (aplikasi && open) {
      setName(aplikasi.nama_aplikasi);
      setDescription(aplikasi.deskripsi || '');
      setStartDate(aplikasi.tanggal_mulai ? aplikasi.tanggal_mulai.split('T')[0] : '');
      setDeadline(aplikasi.tanggal_selesai ? aplikasi.tanggal_selesai.split('T')[0] : '');
      setStatus(aplikasi.status || 'Aktif');
    }
  }, [aplikasi, open]);

  const handleUpdate = async () => {
    if (!aplikasi || !name || !startDate || !deadline) return;
    try {
      setIsSubmitting(true);
      setError(null);
      await kpiApi.updateAplikasi(aplikasi.id_aplikasi, {
        nama_aplikasi: name,
        deskripsi: description,
        tanggal_mulai: startDate,
        tanggal_selesai: deadline,
        status: status as any
      });
      onSuccess();
      onOpenChange(false);
    } catch (err: any) {
      setError(err.message || 'Gagal mengubah aplikasi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Aplikasi</DialogTitle>
          <DialogDescription>Ubah detail aplikasi</DialogDescription>
        </DialogHeader>
        {error && <div className="text-red-500 text-sm mb-4">{error}</div>}
        <div className="space-y-4 py-4">
          <div className="space-y-1.5">
            <Label className="text-sm font-medium">Nama Aplikasi</Label>
            <Input placeholder="Nama aplikasi..." value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm font-medium">Deskripsi</Label>
            <Textarea placeholder="Deskripsi..." className="h-20 resize-none text-sm" value={description} onChange={e => setDescription(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-sm font-medium">Tanggal Mulai</Label>
              <Input type="date" min={minDate} max={maxDate} value={startDate} onChange={e => setStartDate(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm font-medium">Deadline</Label>
              <Input type="date" min={startDate || minDate} max={maxDate} value={deadline} onChange={e => setDeadline(e.target.value)} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm font-medium">Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="w-full text-sm"><SelectValue placeholder="Pilih status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Aktif">Aktif</SelectItem>
                <SelectItem value="Selesai">Selesai</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>Batal</Button>
          <Button onClick={handleUpdate} disabled={!name || !startDate || !deadline || isSubmitting} className="bg-emerald-600 hover:bg-emerald-700 text-white">
            {isSubmitting ? 'Menyimpan...' : 'Simpan'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
