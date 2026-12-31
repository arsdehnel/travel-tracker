import { handlePageError } from '@arsdehnel/rwsdk-atp/worker-error';
import { except, render, route } from 'rwsdk/router';
import { defineApp } from 'rwsdk/worker';

import { Document } from '@/document';
import { headersMiddleware } from '@/middleware/headers';
import loggerMiddleware from '@/middleware/logger';
import { Home } from '@/pages/home';
import type { AppContext } from '@/types';

export type { AppContext };

export default defineApp([loggerMiddleware, headersMiddleware, render(Document, [except(handlePageError), route('/', Home)])]);
