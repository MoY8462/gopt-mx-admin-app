<template>
    <div :class="['max-w-sm p-4 rounded-lg shadow-md absolute right-4 top-4', error ? 'bg-red-50 border border-red-500 text-red-500' : 'bg-green-50 border border-green-500 text-green-500']">
        <p>{{message}}</p>
    </div>
</template>

<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  message: {
    type: String,
    required: true
  },
  error: {
    type: Boolean,
    required: false,
    default: false
  }
});
</script>