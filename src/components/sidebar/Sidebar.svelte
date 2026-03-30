<script lang="ts">

import SidebarHeader from "./sidebar-header/SidebarHeader.svelte";
import MainPage from "../main-page/MainPage.svelte";
import SidebarCalendar from "./calendar/SidebarCalendar.svelte";
import GoalList from "./goal-list/GoalList.svelte";
</script>

<aside class="border-r border-border">
    <SidebarHeader/>
    <SidebarCalendar/>
    <GoalList/>
</aside>