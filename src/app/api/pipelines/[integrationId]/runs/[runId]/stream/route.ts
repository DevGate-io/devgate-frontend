import { cookies } from 'next/headers';
import { ACCESS_TOKEN_KEY } from '@/shared/constants';
import { generateAuthorizationHeader } from '@/shared/lib/generateAuthorizationHeader';

export const dynamic = 'force-dynamic';

type PipelineStreamRouteProps = {
	params: Promise<{
		integrationId: string;
		runId: string;
	}>;
};

export const GET = async (
	request: Request,
	{ params }: PipelineStreamRouteProps,
) => {
	const { integrationId, runId } = await params;
	const project = new URL(request.url).searchParams.get('project');

	if (!project) {
		return new Response(null, { status: 400 });
	}

	const cookieStore = await cookies();
	const token = cookieStore.get(ACCESS_TOKEN_KEY)?.value?.replaceAll('"', '');

	if (!token) {
		return new Response(null, { status: 401 });
	}

	const upstream = new URL(
		`${process.env.NEXT_PUBLIC_API_URL}/integrations/${integrationId}/pipeline/runs/${runId}/stream?project=${encodeURIComponent(project)}`,
	);

	const response = await fetch(upstream, {
		headers: {
			Authorization: generateAuthorizationHeader(token),
			Accept: 'text/event-stream',
		},
		cache: 'no-store',
	});

	if (!response.ok || !response.body) {
		return new Response(null, { status: response.status });
	}

	return new Response(response.body, {
		headers: {
			'Content-Type': 'text/event-stream',
			'Cache-Control': 'no-cache, no-transform',
			Connection: 'keep-alive',
			'X-Accel-Buffering': 'no',
		},
	});
};
