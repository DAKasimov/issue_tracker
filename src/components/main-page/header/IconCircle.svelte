<script lang="ts">
    import type {IconProps} from "@lucide/svelte";
    import type {Component} from "svelte";
    import {cn} from "$lib/utils";

    let {Icon, className} : {Icon : Component<IconProps>, className : string} = $props();
</script>

<button class={cn("rounded-full h-5 w-5 flex items-center justify-center border " +
 "border-white opacity-70 hover:opacity-100 transition-opacity-100", className)}>
    <Icon size={15}/>
</button>