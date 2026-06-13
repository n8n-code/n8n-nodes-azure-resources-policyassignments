import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureResourcesPolicyassignmentsApi implements ICredentialType {
        name = 'N8nDevAzureResourcesPolicyassignmentsApi';

        displayName = 'Azure Resources Policyassignments API';

        icon: Icon = { light: 'file:../nodes/AzureResourcesPolicyassignments/azure-resources-policyassignments.png', dark: 'file:../nodes/AzureResourcesPolicyassignments/azure-resources-policyassignments.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Resources Policyassignments API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
