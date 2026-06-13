import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureResourcesPolicyassignments implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Resources Policyassignments',
                name: 'N8nDevAzureResourcesPolicyassignments',
                icon: { light: 'file:./azure-resources-policyassignments.png', dark: 'file:./azure-resources-policyassignments.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Define customized policies to manage resource access at a scope.',
                defaults: { name: 'Azure Resources Policyassignments' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureResourcesPolicyassignmentsApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
