import { supabase } from '@/lib/supabase';

export async function logAudit(
  action: string,
  entity: string,
  entityLabel: string,
  actorLabel: string,
  details?: string
) {
  const { error } = await supabase.from('audit_logs').insert({
    action,
    entity,
    entity_label: entityLabel,
    actor_label: actorLabel,
    details: details || null,
  });
  if (error) console.error('Failed to write audit log:', error.message);
}
