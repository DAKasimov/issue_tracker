<script lang="ts">

    import {goalsState} from '../../../store/store.svelte.js'
    import GoalProgress from "./GoalProgress.svelte";
    import {calcTotalProgress} from "../../../utils/calc-total-progress";
    import {activeGoal} from "../../../store/active-goal.svelte";
    import {cn} from "$lib/utils";
    import CreateGoal from "./create-goal/CreateGoal.svelte";


</script>

<div>
    <div class="w-full flex items-center justify-between mb-4 p-layout">
        <span>Goals</span>
        <CreateGoal/>
    </div>

    <div>
        <ul class="mx-2">
            {#each goalsState.value as goal}
                <li>
                    <button onclick={()=>{activeGoal.goal = goal}}
                            class={cn("w-full py-2 px-3 rounded-lg mb-2 flex items-center justify-between " +
                             "transition-colors",
                            activeGoal.goal?.id === goal.id ? 'bg-[#222222]' : 'hover:bg-[#222222]')}>
                <span class="flex items-center gap-2">
                    <img src={goal.image} alt={goal.title} class="w-9 h-11 rounded-lg object-cover">
                    <span class="text-md">{goal.title}</span>
                </span>
                        <GoalProgress progress={calcTotalProgress(goal)}/>
                    </button>
                </li>
            {/each}
        </ul>
    </div>
</div>