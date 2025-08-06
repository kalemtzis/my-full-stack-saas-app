import {
  Settings,
  File,
  LayoutDashboard,
  MessageSquare,
  ImageIcon,
  VideoIcon,
  Music,
  Code,
  HeadphonesIcon,
  Volume,
} from "lucide-react";
import { MenuItem } from "./types";

export const MAX_FREE_API_USES = 10;

export const imageTools: MenuItem[] = [
  {
    label: "Image Generation",
    icon: ImageIcon,
    href: "/image-generation",
    color: "text-pink-700",
  },
  {
    label: "Image Restore",
    icon: ImageIcon,
    href: "/transformations/add/restore",
    color: "text-pink-700",
  },
  {
    label: "Generative Fill",
    icon: ImageIcon,
    href: "/transformations/add/fill",
    color: "text-pink-700",
  },
  {
    label: "Object Remove",
    icon: ImageIcon,
    href: "/transformations/add/remove",
    color: "text-pink-700",
  },
  {
    label: "Object Recolor",
    icon: ImageIcon,
    href: "/transformations/add/recolor",
    color: "text-pink-700",
  },
  {
    label: "Background Remove",
    icon: ImageIcon,
    href: "/transformations/add/removeBackground",
    color: "text-pink-700",
  },
];

export const textTools = [
  {
    label: "Conversation",
    icon: MessageSquare,
    href: "/conversation",
    color: "text-violet-500",
  },
  {
    label: "Paraphrase",
    icon: MessageSquare,
    href: "/paraphrase",
    color: "text-violet-500",
  },
  {
    label: "Text To Speech",
    icon: Volume,
    href: "/text-to-speech",
    color: "text-emerald-500",
  },
];

export const voiceTools = [
  {
    label: "Voice Conversation",
    icon: HeadphonesIcon,
    href: "/voice",
    color: "text-pink-900",
  },
  {
    label: "Music Generation",
    icon: Music,
    href: "/music",
    color: "text-emerald-500",
  },
];

export const videoTools = [
  {
    label: "Video Generation",
    icon: VideoIcon,
    href: "/video",
    color: "text-orange-700",
  },
  {
    label: "Image to Video",
    icon: VideoIcon,
    href: "/image-to-video",
    color: "text-orange-700",
  },
];

export const fileTools = [
  {
    label: "Resume Analyzer",
    icon: File,
    href: "/resume",
    color: "text-pink-900",
  },
  {
    label: "PDF Analyzer",
    icon: File,
    href: "/pdf",
    color: "text-pink-900",
  },
];

export const devTools = [
  {
    label: "Code Generation",
    icon: Code,
    href: "/code",
    color: "text-green-700",
  },
];

export const mainRoutes: MenuItem[] = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
    color: "text-sky-500",
  },
  {
    label: "Settings",
    icon: Settings,
    href: "/settings",
  },
];

export const transformationTypes = {
  restore: {
    type: "restore",
    title: "Restore Image",
    subTitle: "Refine images by removing noise and imperfections",
    config: { restore: true },
    icon: ImageIcon,
  },
  removeBackground: {
    type: "removeBackground",
    title: "Background Remove",
    subTitle: "Removes the background of the image using AI",
    config: { removeBackground: true },
    icon: ImageIcon,
  },
  fill: {
    type: "fill",
    title: "Generative Fill",
    subTitle: "Enhance an image's dimensions using AI outpainting",
    config: { fillBackground: true },
    icon: ImageIcon,
  },
  remove: {
    type: "remove",
    title: "Object Remove",
    subTitle: "Identify and eliminate objects from images",
    config: {
      remove: { prompt: "", removeShadow: true, multiple: true },
    },
    icon: ImageIcon,
  },
  recolor: {
    type: "recolor",
    title: "Object Recolor",
    subTitle: "Identify and recolor objects from the image",
    config: {
      recolor: { prompt: "", to: "", multiple: true },
    },
    icon: ImageIcon,
  },
};

export const aspectRatioOptions = {
  "1:1": {
    aspectRatio: "1:1",
    label: "Square (1:1)",
    width: 1000,
    height: 1000,
  },
  "3:4": {
    aspectRatio: "3:4",
    label: "Standard Portrait (3:4)",
    width: 1000,
    height: 1334,
  },
  "9:16": {
    aspectRatio: "9:16",
    label: "Phone Portrait (9:16)",
    width: 1000,
    height: 1778,
  },
};

export const defaultValues = {
  title: "",
  aspectRatio: "",
  color: "",
  prompt: "",
  publicId: "",
};