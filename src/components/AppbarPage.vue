<template>
  <!-- AppBar -->
  <v-app-bar scroll-behavior="elevate" height="80">
    <template #prepend>
      <div
        :style="{
          marginLeft: isMobile ? '0px' : '5px',
          display: 'flex',
          alignItems: 'center',
          height: '100%',
        }"
      >
        <v-img
          :src="LogoImg"
          class="logo-clickable"
          width="180"
          height="70"
          contain
          @click="navigateHome"
        ></v-img>
      </div>
    </template>

    <v-spacer />

    <!-- Main menu (desktop only), built from src/data/menu.js for today -->
    <div class="menu-container" v-show="!isMobile">
      <v-btn
        exact
        :ripple="false"
        :to="{ name: 'home' }"
        class="menu-button"
        height="100%"
        variant="text"
      >
        Home
      </v-btn>

      <template v-for="group in menu.top" :key="group.key">
        <!-- A single link -->
        <v-btn
          v-if="!group.items"
          :ripple="false"
          class="menu-button"
          height="100%"
          variant="text"
          @click="open(group)"
        >
          <span class="menu-label"
            ><template v-for="(line, i) in group.lines" :key="i"
              ><br v-if="i > 0" />{{ line }}</template
            ></span
          >
        </v-btn>

        <!-- A dropdown -->
        <v-menu v-else v-model="openMenus[group.key]" offset-y close-on-content-click>
          <template v-slot:activator="{ props }">
            <v-btn
              class="menu-button call-button"
              :class="{ 'call-active': openMenus[group.key] }"
              v-bind="props"
              height="100%"
              variant="text"
              text-color="black"
            >
              <span class="menu-label"
                ><template v-for="(line, i) in group.lines" :key="i"
                  ><br v-if="i > 0" />{{ line }}</template
                ></span
              >
              <v-icon icon="mdi-menu-down" end></v-icon>
            </v-btn>
          </template>
          <v-list>
            <v-list-item
              v-for="item in group.items"
              :key="item.label"
              @click="open(item)"
            >
              <v-list-item-title>{{ item.label }}</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>
      </template>

      <!-- About: its own pages, then the groups outside their windows -->
      <v-menu v-model="openMenus.about" offset-y :close-on-content-click="false">
        <template v-slot:activator="{ props }">
          <v-btn
            class="menu-button call-button"
            :class="{ 'call-active': openMenus.about }"
            v-bind="props"
            height="100%"
            variant="text"
            text-color="black"
          >
            About
            <v-icon icon="mdi-menu-down" end></v-icon>
          </v-btn>
        </template>
        <v-list class="about-list">
          <v-list-item
            v-for="item in menu.about.items"
            :key="item.label"
            @click="open(item); openMenus.about = false"
          >
            <v-list-item-title>{{ item.label }}</v-list-item-title>
          </v-list-item>
          <template v-if="menu.archived.length">
            <v-divider class="my-1" />
            <v-list-subheader>Earlier pages</v-list-subheader>
            <template v-for="group in menu.archived" :key="group.key">
              <v-list-item
                v-if="!group.items"
                @click="open(group); openMenus.about = false"
              >
                <v-list-item-title>{{ group.lines.join(" ") }}</v-list-item-title>
              </v-list-item>
              <v-list-group v-else :value="group.key">
                <template v-slot:activator="{ props }">
                  <v-list-item v-bind="props" :title="group.lines.join(' ')"></v-list-item>
                </template>
                <v-list-item
                  v-for="item in group.items"
                  :key="item.label"
                  @click="open(item); openMenus.about = false"
                >
                  <v-list-item-title>{{ item.label }}</v-list-item-title>
                </v-list-item>
              </v-list-group>
            </template>
          </template>
        </v-list>
      </v-menu>
    </div>

    <!-- Hamburger Icon for Mobile -->
    <v-app-bar-nav-icon v-show="isMobile" @click="drawer = !drawer" />
  </v-app-bar>

  <!-- Slide Drawer (mobile), same menu as the desktop bar -->
  <v-navigation-drawer v-model="drawer" app temporary left scrollable>
    <v-list>
      <v-list-item :to="{ name: 'home' }" @click="drawer = false">
        <v-list-item-title>Home</v-list-item-title>
      </v-list-item>

      <template v-for="group in menu.top" :key="group.key">
        <v-list-item v-if="!group.items" @click="open(group); drawer = false">
          <v-list-item-title>{{ group.lines.join(" ") }}</v-list-item-title>
        </v-list-item>
        <v-list-group v-else :value="group.key">
          <template v-slot:activator="{ props }">
            <v-list-item v-bind="props" :title="group.lines.join(' ')"></v-list-item>
          </template>
          <v-list-item
            v-for="item in group.items"
            :key="item.label"
            @click="open(item); drawer = false"
          >
            <v-list-item-title>{{ item.label }}</v-list-item-title>
          </v-list-item>
        </v-list-group>
      </template>

      <v-list-group value="about">
        <template v-slot:activator="{ props }">
          <v-list-item v-bind="props" title="About"></v-list-item>
        </template>
        <v-list-item
          v-for="item in menu.about.items"
          :key="item.label"
          @click="open(item); drawer = false"
        >
          <v-list-item-title>{{ item.label }}</v-list-item-title>
        </v-list-item>
        <template v-for="group in menu.archived" :key="group.key">
          <v-list-item v-if="!group.items" @click="open(group); drawer = false">
            <v-list-item-title>{{ group.lines.join(" ") }}</v-list-item-title>
          </v-list-item>
          <v-list-group v-else :value="`about-${group.key}`">
            <template v-slot:activator="{ props }">
              <v-list-item v-bind="props" :title="group.lines.join(' ')"></v-list-item>
            </template>
            <v-list-item
              v-for="item in group.items"
              :key="item.label"
              @click="open(item); drawer = false"
            >
              <v-list-item-title>{{ item.label }}</v-list-item-title>
            </v-list-item>
          </v-list-group>
        </template>
      </v-list-group>
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
import LogoImg from "@/assets/logo.png";
import { ref, reactive, computed } from "vue";
import { useRouter } from "vue-router";
import { useDisplay } from "vuetify";
import { menuFor } from "@/services/menu";

const router = useRouter();
const { mdAndDown } = useDisplay();

const drawer = ref(false);
const isMobile = computed(() => mdAndDown.value);

// The menu for today (Korea Standard Time), or for ?menuDate=YYYY-MM-DD.
const menu = menuFor();

// Which dropdowns are open, by group key
const openMenus = reactive({});

const navigateHome = () => {
  router.push({ name: "home" });
};

// Follow a menu entry: a route name inside the site, or an external address.
const open = (entry) => {
  if (entry.to) router.push({ name: entry.to });
  else if (entry.href) window.open(entry.href, "_blank");
};
</script>

<style lang="sass">
.v-app-bar .menu-button {
  color: black !important;
  font-weight: 600;
  position: relative;
  padding: 0 16px;
  font-size: 13.5px;
  background: transparent !important;
  box-shadow: none !important;

  &:hover {
    background: transparent !important;
  }

  &:active {
    background: transparent !important;
  }

  &.v-btn--active {
    background: transparent !important;
    box-shadow: none !important;
  }

  .v-btn__content {
    color: black !important;
  }

  .v-btn__overlay {
    opacity: 0 !important;
  }
}

.v-app-bar .call-button {
  color: black !important;
  opacity: 1;
  background: transparent !important;
  box-shadow: none !important;

  &:hover {
    background: transparent !important;
  }

  &:active {
    background: transparent !important;
  }

  &.v-btn--active {
    background: transparent !important;
    box-shadow: none !important;
  }

  .v-btn__content {
    color: black !important;
  }

  .v-btn__overlay {
    opacity: 0 !important;
  }
}

.logo-clickable {
  cursor: pointer;
}

.about-list {
  max-height: 70vh;
  overflow-y: auto;
}

@media (max-width: 600px) {
  .v-app-bar .menu-button {
    font-size: 13.5px;
    line-height: 56px;
  }

  .v-app-bar .call-button {
    font-size: 13.5px;
  }
}
</style>
