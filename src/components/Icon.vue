<script setup lang="ts">
import { computed } from 'vue';
import { Icon, addCollection } from '@iconify/vue';
import riIcons from '@iconify-json/ri/icons.json';
import hugeIcons from '@iconify-json/hugeicons/icons.json';

/**
 * Enregistre les collections Iconify localement (bundle hors-ligne) :
 * aucune requête vers l'API Iconify à l'exécution, les icônes sont embarquées
 * dans le bundle Vite (dev + build GitHub Pages via `npm ci`).
 */
addCollection(riIcons);
addCollection(hugeIcons);

/** Collections embarquées, indexées par préfixe Iconify. */
const collections: Record<string, { icons: Record<string, unknown> }> = {
  ri: riIcons,
  hugeicons: hugeIcons,
};

const props = defineProps<{
  /** Nom d'icône au format 'ri-xxx', 'ri:xxx', 'hugeicons:xxx', etc. */
  icon: string;
}>();

/** Normalise 'ri-xxx' / 'ri:xxx' vers 'prefix:name' attendu par Iconify (préfixe par défaut : ri). */
const normalized = computed(() => {
  const name = props.icon.trim();
  if (name.includes(':')) return name;
  return `ri:${name.replace(/^ri-/, '')}`;
});

/** Indique si l'icône normalisée existe dans la collection embarquée correspondante (fallback discret sinon). */
const exists = computed(() => {
  const [prefix, name] = normalized.value.split(':');
  const collection = collections[prefix];
  if (!collection || !name) return false;
  return Object.prototype.hasOwnProperty.call(collection.icons, name);
});
</script>

<template>
  <Icon v-if="exists" :icon="normalized" />
  <span v-else aria-hidden="true" class="inline-block h-[1em] w-[1em] rounded-full bg-current opacity-30"></span>
</template>
