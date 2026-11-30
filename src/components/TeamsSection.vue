<script setup lang="ts">
import { teamFeatures } from '../data/site';
import { openBetaModal } from '../composables/useBetaModal';
import Icon from './Icon.vue';

/**
 * TeamsSection — section « Équipes (Beta) » : cadre spécifique à bordure dégradée
 * présentant les espaces collaboratifs et le CTA « S'inscrire à la beta » qui ouvre la modale.
 */
</script>

<template>
  <section id="equipes" class="relative py-20 sm:py-28">
    <div class="pointer-events-none absolute right-[-8%] top-10 h-[320px] w-[320px] rounded-full bg-vaix-violet/20 blur-[130px]"></div>
    <div class="container-vaix relative">
      <!-- Cadre spécifique beta : bordure dégradée conique -->
      <div v-reveal class="beta-frame">
        <div class="relative rounded-3xl bg-ink-900/90 p-6 backdrop-blur sm:p-10 lg:p-14">
          <span class="badge absolute right-5 top-5 border-vaix-pink/40 bg-vaix-pink/15 !text-vaix-orange sm:right-8 sm:top-8">
            <span class="relative flex h-2 w-2">
              <span class="animate-pulse-ring absolute h-full w-full rounded-full bg-vaix-orange"></span>
              <span class="relative h-2 w-2 rounded-full bg-vaix-orange"></span>
            </span>
            Beta
          </span>

          <p class="badge mb-5">Équipes</p>
          <h2 class="section-title max-w-2xl">
            Votre <span class="text-gradient-x">équipe</span> partage le même
            <span class="text-gradient-ai">espace agentique</span>
          </h2>
          <p class="mt-5 max-w-2xl text-base text-slate-400 sm:text-lg">
            &gt;AIx STUDIO ouvre ses espaces de travail à plusieurs développeurs :
            orchestrez les agents à plusieurs, reviewez les diffs ensemble et suivez
            la télémétrie du projet en commun.
          </p>

          <div class="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
            <article
              v-for="(t, i) in teamFeatures"
              :key="t.title"
              v-reveal="i * 90"
              class="card !bg-white/[0.04]"
            >
              <div class="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-vaix-violet/40 bg-vaix-violet/10 text-2xl text-vaix-cyan">
                <Icon :icon="t.icon" />
              </div>
              <h3 class="font-display text-base font-bold text-white">{{ t.title }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-400">{{ t.description }}</p>
            </article>
          </div>

          <div class="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <button type="button" class="btn-primary" @click="openBetaModal">
              <Icon icon="hugeicons:test-tube-01" />
              S'inscrire à la beta
            </button>
            <p class="text-sm text-slate-500">Accès progressif — liste d'attente par ordre d'inscription.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
