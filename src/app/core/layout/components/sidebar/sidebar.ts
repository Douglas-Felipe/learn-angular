import { NgTemplateOutlet } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  CHANGE_DETECTION_PATHS,
  DEPENDENCY_INJECTION_PATHS,
  REACTIVITY_PATHS,
  RENDERING_PATHS,
} from '@routing';
import { NavItem } from './interfaces/nav-item.interface';

@Component({
  selector: 'app-sidebar',
  imports: [NgTemplateOutlet, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
})
export class Sidebar {
  protected readonly isCollapsed = signal(false);
  protected readonly expandedGroups = signal<Record<string, boolean>>({
    [CHANGE_DETECTION_PATHS.root]: true,
    [RENDERING_PATHS.root]: true,
    [DEPENDENCY_INJECTION_PATHS.root]: true,
    [REACTIVITY_PATHS.root]: true,
  });

  protected readonly navItems = signal<NavItem[]>([
    {
      label: 'Home',
      route: '/',
      icon: 'home',
      exact: true,
      description: 'Visão geral do projeto',
    },
    {
      label: 'Lifecycle',
      route: '/life-cycle',
      icon: 'lifecycle',
      exact: false,
      description: 'Ganchos de ciclo de vida',
    },
    {
      label: 'Change Detection',
      route: CHANGE_DETECTION_PATHS.root,
      icon: 'change-detection',
      exact: false,
      description: 'Zone.js vs Zoneless',
      children: [
        {
          label: 'Resumo',
          route: CHANGE_DETECTION_PATHS.summary,
          badge: 'Guia',
        },
        {
          label: 'Zone.js (Clássico)',
          route: CHANGE_DETECTION_PATHS.zoneJs,
          badge: 'Tick',
        },
        {
          label: 'Zoneless + Signals',
          route: CHANGE_DETECTION_PATHS.zoneless,
          badge: 'v22',
        },
      ],
    },
    {
      label: 'Renderização & DOM',
      route: RENDERING_PATHS.root,
      icon: 'rendering',
      exact: false,
      description: 'Ivy, DOM & Paint',
      children: [
        {
          label: 'Resumo',
          route: RENDERING_PATHS.summary,
          badge: 'Guia',
        },
        {
          label: 'Ciclo do Ivy & Browser',
          route: RENDERING_PATHS.ivyCycle,
          badge: 'Lab',
        },
      ],
    },
    {
      label: 'Injeção de Dependências',
      route: DEPENDENCY_INJECTION_PATHS.root,
      icon: 'dependency-injection',
      exact: false,
      description: '@Service, Providers & Árvore DI',
      children: [
        {
          label: 'Resumo',
          route: DEPENDENCY_INJECTION_PATHS.summary,
          badge: 'Guia',
        },
        {
          label: 'Árvore de DI & Modificadores',
          route: DEPENDENCY_INJECTION_PATHS.diTree,
          badge: 'Lab',
        },
      ],
    },
    {
      label: 'Reatividade',
      route: REACTIVITY_PATHS.root,
      icon: 'reactivity',
      exact: false,
      description: 'Signals & dados assíncronos',
      children: [
        {
          label: 'Resumo',
          route: REACTIVITY_PATHS.summary,
          badge: 'Guia',
        },
        {
          label: 'Signal & linkedSignal',
          route: REACTIVITY_PATHS.signals,
          badge: 'Lab',
        },
        {
          label: 'Effect',
          route: REACTIVITY_PATHS.effect,
          badge: 'Lab',
        },
        {
          label: 'Resource',
          route: REACTIVITY_PATHS.resource,
          badge: 'Lab',
        },
      ],
    },
  ]);

  protected isGroupExpanded(route: string): boolean {
    return !!this.expandedGroups()[route];
  }

  protected toggleGroup(route: string): void {
    this.expandedGroups.update((groups) => ({
      ...groups,
      [route]: !groups[route],
    }));
  }

  protected toggleCollapse(): void {
    this.isCollapsed.update((collapsed) => !collapsed);
  }
}
