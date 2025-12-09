<template>
    <div class="flex items-center justify-center">
        <div class="relative flex flex-col items-center">
            <!-- Spinner animado -->
            <div class="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
            
            <!-- Opcional: Texto de carga -->
            <p v-if="text" class="text-center text-gray-600 text-sm mt-3">{{ text }}</p>
        </div>
    </div>
</template>

<script setup>
defineProps({
    text: {
        type: String,
        default: ''
    }
});
</script>

<style scoped>
@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

.animate-spin {
    animation: spin 1s linear infinite;
}
</style>
