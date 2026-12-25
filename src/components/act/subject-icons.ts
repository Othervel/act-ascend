import { BookOpen, FlaskConical, PenLine, Sigma, type LucideIcon } from "lucide-react";
import type { Subject } from "@/config/app";

export const SUBJECT_ICON: Record<Subject, LucideIcon> = { english: PenLine, math: Sigma, reading: BookOpen, science: FlaskConical };
