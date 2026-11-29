<script setup lang="ts">
import { computed } from 'vue';
import { Icon, addCollection } from '@iconify/vue';
import riIcons from '@iconify-json/ri/icons.json';

/**
 * Enregistre la collection Remix Icon localement (bundle hors-ligne) :
 * aucune requête vers l'API Iconify à l'exécution, les icônes sont embarquées
 * dans le bundle Vite (dev + build GitHub Pages via `npm ci`).
 */
addCollection(riIcons);

const props = defineProps<{
  /** Nom d'icône au format 'ri-xxx' ou 'ri:xxx'. */
  icon: string;
}>();

/** Normalise 'ri-xxx' / 'ri:xxx' vers le format 'ri:xxx' attendu par Iconify. */
const normalized = computed(() => {
  const name = props.icon.trim();
  if (name.includes(':')) return name;
  return `ri:${name.replace(/^ri-/, '')}`;
});

/** Indique si l'icône normalisée existe dans la collection embarquée (fallback discret sinon). */
const exists = computed(() => {
  const [prefix, name] = normalized.value.split(':');
  if (prefix !== 'ri' || !name) return false;
  return Object.prototype.hasOwnProperty.call(riIcons.icons, name);
});
</script>

<template>
  <Icon v-if="exists" :icon="normalized" />
  <span v-else aria-hidden="true" class="inline-block h-[1em] w-[1em] rounded-full bg-current opacity-30"></span>
</template>
