<script lang="ts">

    import Sidebar from "./components/sidebar/Sidebar.svelte";
    import MainPage from "./components/main-page/MainPage.svelte";
</script>

<main class="flex h-screen">
    <div class="w-9/12 m-auto grid grid-cols-[.6fr_2fr] bg-[#181818] shadow rounded-2xl">
        <Sidebar/>
        <MainPage/>
    </div>
</main>