/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Sidebar } from './Sidebar';
import { SidebarMenu, type SidebarSection } from './SidebarMenu';
import { SidebarLink } from './SidebarLink';

const SECTIONS: SidebarSection[] = [
  {
    title: 'Fundamentos',
    items: [
      { label: 'Introducción', href: '/docs/intro' },
      { label: 'Tokens', href: '/docs/tokens' },
    ],
  },
  {
    title: 'Componentes',
    items: [
      { label: 'Button', href: '/docs/button' },
      { label: 'Drawer', href: '/docs/drawer' },
    ],
  },
];

describe('Sidebar Components', () => {
  it('renderiza Sidebar como aside con variantes, tamaño y forwardRef', () => {
    const ref = React.createRef<HTMLElement>();
    render(
      <Sidebar ref={ref} variant="glow" size="lg" aria-label="Navegación principal">
        <span>Contenido Sidebar</span>
      </Sidebar>
    );

    const aside = screen.getByLabelText('Navegación principal');
    expect(aside.tagName).toBe('ASIDE');
    expect(aside).toHaveClass('border-accent/30');
    expect(aside).toHaveClass('shadow-[inset_-1px_0_0_0_var(--color-accent-glow)]');
    expect(aside).toHaveClass('w-76');
    expect(ref.current).toBe(aside);
  });

  it('marca aria-current="page" en la ruta activa y expande/colapsa secciones con aria-expanded', () => {
    render(
      <SidebarMenu
        sections={SECTIONS}
        currentPath="/docs/intro"
        defaultCollapsed={true}
      />
    );

    const fundamentosBtn = screen.getByRole('button', { name: /fundamentos/i });
    const componentesBtn = screen.getByRole('button', { name: /componentes/i });

    expect(fundamentosBtn).toHaveAttribute('aria-expanded', 'true');
    expect(componentesBtn).toHaveAttribute('aria-expanded', 'false');

    const activeLink = screen.getByRole('link', { name: 'Introducción' });
    const inactiveLink = screen.getByRole('link', { name: 'Tokens' });
    expect(activeLink).toHaveAttribute('aria-current', 'page');
    expect(inactiveLink).not.toHaveAttribute('aria-current');

    fireEvent.click(componentesBtn);
    expect(componentesBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('link', { name: 'Drawer' })).toBeInTheDocument();

    fireEvent.click(fundamentosBtn);
    expect(fundamentosBtn).toHaveAttribute('aria-expanded', 'false');
  });

  it('filtra elementos por búsqueda y muestra empty state cuando no hay coincidencias', () => {
    render(
      <SidebarMenu
        sections={SECTIONS}
        currentPath="/docs/intro"
        searchPlaceholder="Buscar componente..."
        emptySearchText="No se encontraron resultados"
      />
    );

    const input = screen.getByPlaceholderText('Buscar componente...');
    fireEvent.change(input, { target: { value: 'Drawer' } });

    expect(screen.getByRole('link', { name: 'Drawer' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Introducción' })).not.toBeInTheDocument();

    fireEvent.change(input, { target: { value: 'inexistente-xyz' } });
    expect(screen.getByText('No se encontraron resultados')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /limpiar filtro/i }));
    expect(screen.queryByText('No se encontraron resultados')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Introducción' })).toBeInTheDocument();
  });

  it('soporta linkPropName="href" vs linkPropName="to" en SidebarLink', () => {
    const CustomRouterLink = ({
      to,
      href,
      children,
      ...rest
    }: {
      to?: string;
      href?: string;
      children: React.ReactNode;
    }) => (
      <a data-to={to ?? ''} data-href={href ?? ''} {...rest}>
        {children}
      </a>
    );

    const handleClick = vi.fn();

    render(
      <ul>
        <SidebarLink
          href="/ruta-to"
          label="Enlace Router"
          isActive={true}
          as={CustomRouterLink}
          linkPropName="to"
          onClick={handleClick}
        />
        <SidebarLink
          href="/ruta-href"
          label="Enlace Nativo"
          isActive={false}
          as={CustomRouterLink}
          linkPropName="href"
        />
      </ul>
    );

    const toLink = screen.getByText('Enlace Router').closest('a');
    const hrefLink = screen.getByText('Enlace Nativo').closest('a');

    expect(toLink).toHaveAttribute('data-to', '/ruta-to');
    expect(toLink).toHaveAttribute('data-href', '');
    expect(toLink).toHaveAttribute('aria-current', 'page');

    expect(hrefLink).toHaveAttribute('data-href', '/ruta-href');
    expect(hrefLink).toHaveAttribute('data-to', '');
    expect(hrefLink).not.toHaveAttribute('aria-current');

    fireEvent.click(toLink!);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
