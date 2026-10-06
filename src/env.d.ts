/// <reference types="astro/client" />

declare namespace App {
  interface Locals {
    sources?: import('./lib/mla').Source[];
    risks?: { id: string; title: string; likelihood: number; impact: number; summary: string }[];
  }
}
