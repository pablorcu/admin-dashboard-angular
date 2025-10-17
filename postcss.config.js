/**
 * PostCSS configuration file for the Angular admin dashboard project.
 *
 * This configuration enables Tailwind CSS for utility-first styling and
 * Autoprefixer for automatic vendor prefix addition to CSS properties.
 *
 * @type {Object}
 * @property {Object} plugins - PostCSS plugins configuration
 * @property {Object} plugins.tailwindcss - Tailwind CSS plugin configuration (empty object uses defaults)
 * @property {Object} plugins.autoprefixer - Autoprefixer plugin configuration (empty object uses defaults)
 */
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
