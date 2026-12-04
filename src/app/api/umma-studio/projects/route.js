import { NextResponse } from 'next/server';
import { z } from 'zod';
import { adminDb } from '../../../../utils/firebase-admin';
import { recordUmmaAudit, requireUmmaUser } from '../../../../utils/umma-studio/auth-guard';

const ProjectSchema = z.object({
  id: z.string().trim().min(1).max(80).optional(),
  name: z.string().trim().min(1).max(120),
  slug: z.string().trim().max(120).optional().default(''),
  software: z.string().trim().max(60).optional().default('UMMA CORE'),
  role: z.enum(['planificador', 'ejecutor', 'critico']).optional().default('planificador'),
  units: z.enum(['mm', 'cm', 'm']).optional().default('mm'),
  editMode: z.enum(['delta', 'nuevo']).optional().default('delta'),
  notes: z.string().max(2000).optional().default(''),
  doc: z.record(z.string(), z.any()).optional(),
});

function projectsCol(uid) {
  return adminDb.collection('umma_projects').doc(uid).collection('items');
}

export async function GET(request) {
  const auth = await requireUmmaUser(request, { limit: 60, windowMs: 60_000 });
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error, code: auth.code }, { status: auth.status });
  }
  if (!adminDb) return NextResponse.json({ ok: true, projects: [] });
  const snap = await projectsCol(auth.uid).orderBy('updatedAt', 'desc').limit(50).get();
  const projects = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  return NextResponse.json({ ok: true, projects });
}

export async function POST(request) {
  const auth = await requireUmmaUser(request, { limit: 30, windowMs: 60_000 });
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error, code: auth.code }, { status: auth.status });
  }
  const body = await request.json().catch(() => null);
  const parsed = ProjectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Datos de proyecto invalidos.' }, { status: 400 });
  }
  const now = new Date().toISOString();
  const id = parsed.data.id || `proj_${Date.now()}`;
  const item = { ...parsed.data, id, ownerUid: auth.uid, createdAt: now, updatedAt: now };
  if (adminDb) {
    await projectsCol(auth.uid).doc(id).set(item);
  }
  await recordUmmaAudit({ uid: auth.uid, action: 'project_create', status: 200, detail: id, ip: auth.ip });
  return NextResponse.json({ ok: true, project: item });
}

export async function PATCH(request) {
  const auth = await requireUmmaUser(request, { limit: 30, windowMs: 60_000 });
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error, code: auth.code }, { status: auth.status });
  }
  const body = await request.json().catch(() => null);
  const parsed = ProjectSchema.extend({ id: z.string().trim().min(1).max(80) }).safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'ID o datos de proyecto invalidos.' }, { status: 400 });
  }
  if (!adminDb) return NextResponse.json({ ok: false, error: 'DB no disponible.' }, { status: 503 });
  const ref = projectsCol(auth.uid).doc(parsed.data.id);
  const snap = await ref.get();
  if (!snap.exists || snap.data()?.ownerUid !== auth.uid) {
    return NextResponse.json({ ok: false, error: 'Proyecto no encontrado o sin permisos.' }, { status: 403 });
  }
  const updated = { ...snap.data(), ...parsed.data, ownerUid: auth.uid, updatedAt: new Date().toISOString() };
  await ref.set(updated, { merge: true });
  await recordUmmaAudit({ uid: auth.uid, action: 'project_update', status: 200, detail: parsed.data.id, ip: auth.ip });
  return NextResponse.json({ ok: true, project: updated });
}

export async function DELETE(request) {
  const auth = await requireUmmaUser(request, { limit: 20, windowMs: 60_000 });
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error, code: auth.code }, { status: auth.status });
  }
  const { searchParams } = new URL(request.url);
  const id = String(searchParams.get('id') || '').trim();
  if (!id) return NextResponse.json({ ok: false, error: 'ID de proyecto requerido.' }, { status: 400 });
  if (!adminDb) return NextResponse.json({ ok: false, error: 'DB no disponible.' }, { status: 503 });
  const ref = projectsCol(auth.uid).doc(id);
  const snap = await ref.get();
  if (!snap.exists || snap.data()?.ownerUid !== auth.uid) {
    return NextResponse.json({ ok: false, error: 'Proyecto no encontrado o sin permisos.' }, { status: 403 });
  }
  await ref.delete();
  await recordUmmaAudit({ uid: auth.uid, action: 'project_delete', status: 200, detail: id, ip: auth.ip });
  return NextResponse.json({ ok: true, deletedId: id });
}
