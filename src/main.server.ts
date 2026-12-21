import { ApplicationRef } from '@angular/core';
import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server';

/**
 * Starts the app on the server for SSR and prerendering.
 * @param context Server bootstrap context provided by Angular SSR.
 */
const bootstrap: (context: BootstrapContext) => Promise<ApplicationRef> = (context: BootstrapContext): Promise<ApplicationRef> => bootstrapApplication(AppComponent, config, context);

export default bootstrap;
