import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  Button,
  Badge,
  Alert,
  AlertTitle,
  AlertDescription,
  EmptyState,
  Breadcrumbs,
  SectionHeading,
  Divider,
  FormField,
  Container,
} from '@/components/ui';
import { HeritageMarks } from '@/components/site/HeritageMarks';

describe('UI Component Library', () => {
  describe('Button', () => {
    it('renders with children and default primary variant', () => {
      const html = renderToStaticMarkup(<Button>Click Me</Button>);
      expect(html).toContain('Click Me');
      expect(html).toContain('from-primary');
      expect(html).toContain('rounded-full');
      expect(html).toContain('btn-component');
      expect(html).not.toContain('clip-');
      expect(html).toContain('aria-busy="false"');
    });

    it('sets aria-busy and disabled when isLoading is true', () => {
      const html = renderToStaticMarkup(<Button isLoading>Processing</Button>);
      expect(html).toContain('aria-busy="true"');
      expect(html).toContain('disabled');
      expect(html).toContain('animate-spin');
    });

    it('supports text and outline variants', () => {
      const textHtml = renderToStaticMarkup(<Button variant="text">Text Button</Button>);
      expect(textHtml).toContain('Text Button');
      expect(textHtml).toContain('underline-offset-4');

      const outlineHtml = renderToStaticMarkup(<Button variant="outline">Outline</Button>);
      expect(outlineHtml).toContain('border-primary');
    });
  });

  describe('Badge', () => {
    it('renders correct content and success variant', () => {
      const html = renderToStaticMarkup(<Badge variant="success">Confirmed</Badge>);
      expect(html).toContain('Confirmed');
      expect(html).toContain('emerald');
    });

    it('renders destructive variant', () => {
      const html = renderToStaticMarkup(<Badge variant="destructive">Cancelled</Badge>);
      expect(html).toContain('Cancelled');
      expect(html).toContain('destructive');
    });
  });

  describe('Alert', () => {
    it('renders alert with role="alert" and content', () => {
      const html = renderToStaticMarkup(
        <Alert variant="warning">
          <AlertTitle>Notice</AlertTitle>
          <AlertDescription>Please check payment status.</AlertDescription>
        </Alert>
      );
      expect(html).toContain('role="alert"');
      expect(html).toContain('Notice');
      expect(html).toContain('Please check payment status.');
      expect(html).toContain('border-gold');
      expect(html).toContain('rounded-[28px]');
    });
  });

  describe('EmptyState', () => {
    it('renders title, description and action', () => {
      const html = renderToStaticMarkup(
        <EmptyState
          title="No Publications Found"
          description="Catalogue items will appear once added."
          actionLabel="Refresh Catalogue"
          actionHref="/store"
        />
      );
      expect(html).toContain('No Publications Found');
      expect(html).toContain('Catalogue items will appear once added.');
      expect(html).toContain('Refresh Catalogue');
      expect(html).toContain('href="/store"');
      expect(html).toContain('rounded-[44px]');
    });
  });

  describe('Breadcrumbs', () => {
    it('renders breadcrumbs with correct aria attributes', () => {
      const html = renderToStaticMarkup(
        <Breadcrumbs
          items={[
            { label: 'Books', href: '/books' },
            { label: 'Final Year Chronicles' },
          ]}
        />
      );
      expect(html).toContain('aria-label="Breadcrumb"');
      expect(html).toContain('href="/books"');
      expect(html).toContain('Final Year Chronicles');
      expect(html).toContain('aria-current="page"');
    });
  });

  describe('SectionHeading', () => {
    it('renders eyebrow, title and description', () => {
      const html = renderToStaticMarkup(
        <SectionHeading
          eyebrow="Curated Works"
          title="Publications & Books"
          description="Literary works authored by Mr Emmanuel."
        />
      );
      expect(html).toContain('Curated Works');
      expect(html).toContain('Publications &amp; Books');
      expect(html).toContain('Literary works authored by Mr Emmanuel.');
    });
  });

  describe('Divider', () => {
    it('renders horizontal divider with label', () => {
      const html = renderToStaticMarkup(<Divider label="Or Proceed With" />);
      expect(html).toContain('role="separator"');
      expect(html).toContain('Or Proceed With');
    });

    it('renders vertical divider with correct aria orientation', () => {
      const html = renderToStaticMarkup(<Divider orientation="vertical" />);
      expect(html).toContain('aria-orientation="vertical"');
    });
  });

  describe('FormField', () => {
    it('renders label and error message with alert role', () => {
      const html = renderToStaticMarkup(
        <FormField
          label="Email Address"
          htmlFor="email"
          error="Valid email is required"
          required
        >
          <input id="email" type="email" />
        </FormField>
      );
      expect(html).toContain('Email Address');
      expect(html).toContain('role="alert"');
      expect(html).toContain('Valid email is required');
    });
  });

  describe('Container', () => {
    it('renders with appropriate max width classes', () => {
      const html = renderToStaticMarkup(<Container size="wide">Content</Container>);
      expect(html).toContain('max-w-7xl');
      expect(html).toContain('Content');
    });
  });
  describe('HeritageMarks', () => {
    it('renders the symbolic marks with a generic label and no factual count', () => {
      const html = renderToStaticMarkup(<HeritageMarks />);
      expect(html).toContain('heritage-marks');
      expect(html).toContain('A legacy that speaks');
      expect(html).not.toMatch(/\d+\s+(years|books|programmes)/i);
    });
  });
});
