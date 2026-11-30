import { ref } from 'vue';

/** État partagé d'ouverture de la modale bêta (évite le prop-drilling entre composants). */
const isOpen = ref(false);

/** Ouvre la modale d'inscription à la bêta. */
export function openBetaModal(): void {
  isOpen.value = true;
}

/** Ferme la modale d'inscription à la bêta. */
export function closeBetaModal(): void {
  isOpen.value = false;
}

/** Composable d'accès à l'état partagé de la modale bêta. */
export function useBetaModal(): {
  isOpen: typeof isOpen;
  openBetaModal: () => void;
  closeBetaModal: () => void;
} {
  return { isOpen, openBetaModal, closeBetaModal };
}
