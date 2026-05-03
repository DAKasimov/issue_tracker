<script lang="ts">
    import * as DropdownMenu from "$lib/components/ui/dropdown-menu";
    import {CirclePlus} from '@lucide/svelte'
    import {IMAGES} from "./images.data";
    import {goalsState} from "../../../../store/store.svelte";

    let title = ''
    let imageId = ''

    const createGoal = () => {
        const imageFound = IMAGES.find((img)=>img.id === imageId)
        if (!title || !imageFound) return alert('Please provide a title')

        goalsState.value = [
            ...goalsState.value,
            {
                id : crypto.randomUUID(),
                title,
                image : imageFound.image,
                bigImage : imageFound.image,
                tasks : []
            }
        ]
    }
</script>

<div class="">
    <DropdownMenu.Root>
        <DropdownMenu.Trigger>
            {#snippet child({props})}
                <button
                        {...props}
                        class="opacity-50 hover:opacity-100 transition-opacity"
                >
                    <CirclePlus size={20}/>
                </button>
            {/snippet}
        </DropdownMenu.Trigger>
        <DropdownMenu.Content class="bg-black text-white w-full">
            <DropdownMenu.Group>
                <DropdownMenu.Label class="text-white">Создание цели</DropdownMenu.Label>
                <DropdownMenu.Separator/>
                <div class="p-4">
                    <div class="flex items-center gap-3 mb-3">
                        {#each IMAGES as image}
                            <button onclick={()=>{
                                imageId = image.id
                            }}>
                                <img
                                        src={image.image}
                                        alt={image.id}
                                        class="h-10 w-8  rounded object-cover
                                            hover:ring-2 hover:ring-white/30
{imageId === image.id ? 'ring-2 ring-white/50' : ''}"
                                />
                            </button>
                        {/each}
                    </div>
                    <div class="border border-transparent bg-[#222222] focus:within-white/20 flex items-center
    gap-1.5 rounded px-2 py-[0.19rem] w-xs">


                        <input
                                type="text"
                                placeholder="Введите название цели"
                                class="bg-transparent outline-0 w-full"
                                bind:value={title}
                        />


                    </div>
                    <div>
                        <button
                                class="mt-3 w-full rounded bg-[#333] px-3 py-2 hover:bg-[#444] transition-colors"
                                onclick={createGoal}
                        >
                            Добавить
                        </button>
                    </div>
                </div>
            </DropdownMenu.Group>
        </DropdownMenu.Content>
    </DropdownMenu.Root>
</div>