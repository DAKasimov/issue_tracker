<script lang="ts">
    import {Ellipsis, Plus, Search, Users} from '@lucide/svelte'
    import IconCircle from "./IconCircle.svelte";
    import type {KeyboardEventHandler} from "svelte/elements";

    let searchTerm = $state('')

    const handleSearch = (event: KeyboardEvent) => {
        if (event.key === 'Enter') {
            console.log(searchTerm)
        }
    }
</script>

<header class="border-b border-border p-layout flex items-center justify-between">
    <div class="border border-transparent bg-[#222222] focus:within-white/20 flex items-center
    gap-1.5 rounded px-2 py-[0.19rem] w-xs">

        <Search class="opacity-40" size={20}/>

        <input
                type="text"
                placeholder="Search"
                class="bg-transparent outline-0 w-full"
                bind:value={searchTerm}
                onkeydown={handleSearch}
        />
    </div>
    <div class="flex items-center gap-4">
        <IconCircle Icon={Users}/>
        <IconCircle Icon={Plus}/>
        <IconCircle Icon={Ellipsis}/>
    </div>

</header>