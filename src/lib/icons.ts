import {
  Activity,
  Baby,
  Compass,
  Ear,
  FileSearch,
  FileText,
  HeartHandshake,
  ListChecks,
  Lock,
  MessageCircle,
  Sparkles,
  Wheat,
} from "lucide-react";

/**
 * Registro de ícones usados em conteúdo. Os arquivos de dados guardam só o nome (string),
 * porque componentes não atravessam a fronteira Server -> Client Component.
 */
export const icons = {
  activity: Activity,
  baby: Baby,
  compass: Compass,
  ear: Ear,
  fileSearch: FileSearch,
  fileText: FileText,
  heartHandshake: HeartHandshake,
  listChecks: ListChecks,
  lock: Lock,
  messageCircle: MessageCircle,
  sparkles: Sparkles,
  wheat: Wheat,
} as const;

export type IconName = keyof typeof icons;
