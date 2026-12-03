import { NextRequest, NextResponse } from 'next/server';

interface LeadRequest {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

interface SalesforceTokenResponse {
  access_token: string;
}

interface SalesforceErrorResponse {
  error?: string;
  error_description?: string;
  message?: string;
}

interface SalesforceLeadResponse {
  id?: string;
  success?: boolean;
  [key: string]: unknown;
}

const PROJECT_NAME = 'Infinium Altitude';
const DEFAULT_MESSAGE = 'Website Lead';

function getRequiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function parseFullName(name?: string) {
  const parts = name?.trim().split(/\s+/).filter(Boolean) ?? [];

  return {
    firstName: parts[0] || 'Website',
    lastName: parts.slice(1).join(' ') || 'User',
  };
}

async function getSalesforceAccessToken(): Promise<string> {
  const tokenUrl = getRequiredEnv('SALESFORCE_TOKEN_URL');
  const clientId = getRequiredEnv('SALESFORCE_CLIENT_ID');
  const clientSecret = getRequiredEnv('SALESFORCE_CLIENT_SECRET');

  const response = await fetch(tokenUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: clientId,
      client_secret: clientSecret,
    }),
    cache: 'no-store',
  });

  const data = (await response.json()) as SalesforceTokenResponse | SalesforceErrorResponse;

  if (!response.ok || !('access_token' in data)) {
    const errorMessage =
      'error_description' in data
        ? data.error_description
        : 'Failed to authenticate with Salesforce';

    throw new Error(errorMessage);
  }

  return data.access_token;
}

async function createSalesforceLead(
  accessToken: string,
  lead: {
    FirstName: string;
    LastName: string;
    Email: string;
    Phone?: string;
    Project__c: string;
    Message: string;
  },
): Promise<SalesforceLeadResponse> {
  const leadUrl = getRequiredEnv('SALESFORCE_LEAD_URL');

  const response = await fetch(leadUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(lead),
    cache: 'no-store',
  });

  const data = (await response.json()) as SalesforceLeadResponse;

  if (!response.ok) {
    throw new Error('Failed to create Salesforce lead');
  }

  return data;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as LeadRequest;

    const { name, email, phone, message } = body;

    if (!name?.trim() || !email?.trim()) {
      return NextResponse.json(
        {
          error: true,
          message: 'Name and email are required.',
        },
        { status: 400 },
      );
    }

    const { firstName, lastName } = parseFullName(name);

    const leadPayload = {
      FirstName: firstName,
      LastName: lastName,
      Email: email.trim(),
      ...(phone?.trim() && {
        Phone: phone.trim(),
      }),
      Project__c: PROJECT_NAME,
      Message: message?.trim() || DEFAULT_MESSAGE,
    };

    const accessToken = await getSalesforceAccessToken();

    const salesforceResponse = await createSalesforceLead(accessToken, leadPayload);

    return NextResponse.json(
      {
        error: false,
        message: 'Lead submitted successfully.',
        data: {
          id: salesforceResponse.id ?? null,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error('Salesforce lead submission failed:', error);

    return NextResponse.json(
      {
        error: true,
        message: 'Unable to submit your request. Please try again later.',
      },
      { status: 500 },
    );
  }
}
