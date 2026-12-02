# AI Model

**Use an AI model to prepare first drafts for your team to check.** It is optional. Scans, scores, built-in playbooks and compliance checks work without it.

| Task | Without AI | With AI | What your team must do |
|---|---|---|---|
| **[Create a compliance pack](../compliance.md#create-a-pack-from-a-document)** | The platform suggests rules by looking for known wording. | AI can suggest more rules, with quotes from the document. It can also list requirements that need a manual check. | Compare every rule with the original document, select **Accept** only for rules that are correct, and look for anything missed. |
| **[Fix a finding](../remediation.md#ai-remediation)** | The platform uses a specific built-in playbook or general guidance. | AI can write guidance for that type of finding, including steps and ways to check or undo the change. It can also include commands when needed. After someone approves it, it can be used for similar findings if your settings allow it. | Review and test the guidance before making changes. |

**How this helps:**

- It can save time when your team reads long regulations or starts writing a fix.
- It can provide a starting point when there is no specific built-in playbook.
- You can use a cloud provider or a model on your own server.

**What it does not do:** AI does not scan your systems, calculate scores or make changes to your systems. It is not used for OT findings, and it does not replace your security, compliance or legal experts.

## What is sent and when

By default, turning on the model does not turn on AI remediation. The default setting in Remediation is **Use built-in playbooks only (nothing is sent to the AI)**. Before you turn on a model, open **Settings** in [Remediation](../remediation.md#choose-how-ai-is-used) and check the saved choice. It may be different from the default.

| Feature | When data is sent | What is sent |
|---|---|---|
| **Packs from documents** | When you create a draft with **Also read it with AI** selected, or select **Read with AI** or **Run AI again**. The first option is **off by default**. | The draft name and document text. Before sending the document text, the platform tries to replace email addresses, IPv4 addresses and PEM key or certificate blocks. Other confidential text, including any in the draft name, can still be sent. |
| **Remediation** | Only if one of the **Allow AI remediation** options is selected. A user with `remediation.manage` can select **Remediation from AI**. Creating a plan can also send requests **automatically** for types of finding that have no playbook. | Finding details. The platform tries to replace host names, IP addresses and file paths, but may miss some. OT findings are not sent. |
| **Fetch models** | When you select it. | The API key, if there is one. |
| **Test** | When you select it. | A short message and the API key, if there is one. This may cost money. |

**Remediation from AI** shows the answer to the person who asked for it, marked as not reviewed. It is used for other findings and plans **only after it is approved** and if your Remediation settings allow it. If a playbook is rejected, AI cannot write a new one for that type of finding until the rejected playbook is deleted.

!!! warning "Get approval first"
    Check the provider, its location, and how it keeps and uses your data. Do not send confidential text unless you are allowed to share it. To keep AI requests on your network, use an approved model on your own server and check that it does not send data elsewhere.

## Add an AI model

You need `integrations.view`, `integrations.create` and `integrations.update`. Only one AI model can be set up at a time.

1. In **Integrations**, under **Create Integration**, select **AI model**.

    ![AI model integration](../assets/img/user-guide/integrations--ai.png)

2. Choose a **Provider**:

    | Group | Providers |
    |---|---|
    | **Cloud** | OpenRouter, OpenAI, Anthropic (Claude), Google Gemini, Mistral AI, Groq, DeepSeek, xAI (Grok), Together AI, Fireworks AI |
    | **Your own server** | Ollama, LM Studio, vLLM, or another server that works with the OpenAI API |

3. Check the **Base URL**. For your own server, enter an address that the platform can reach. For another OpenAI-compatible service, check where it is hosted, because it may be outside your network. Use `https://` where possible, because `http://` does not encrypt data sent over the network.
4. Enter the **API key**. Cloud providers need one. It is optional for providers under **Your own server**, unless the server requires it.
5. Select **Fetch models** and choose a model, or enter its ID. This step contacts the provider and sends the API key, if there is one. If prices are available, they appear in the list.
6. Choose whether to select **Turn on the AI integration**, then select **Save**. It is selected by default for a new model. Clear it if you are not ready to use AI.
7. If the model is on, select **Test**. This sends a short message and may cost money.

Choose a model that supports structured output, if the list shows this. If a model does not return answers in the required format, AI features may fail.

## Manage the AI model

| Action | What happens |
|---|---|
| **Edit** | Changes the settings. Leave **API key** empty to keep the saved key if the provider and **Base URL** stay the same. If you change either one, enter the key again. If you save without it, the old key is removed. |
| **Test** | Checks that the model works. The model must be ready. |
| **Turn off** / **Turn on** | Stops or allows new requests from all AI features. Requests already in progress may still finish. |
| **Remove** (bin icon) | Removes the settings and API key. Drafts, published packs and AI-written playbooks stay in the platform. |

The saved key is used only with the provider and **Base URL** it was saved for. Check a new address carefully before you enter a key.

Turning off or removing the model does not stop the use of **approved** AI-written playbooks. To use only built-in and general playbooks, select **Use built-in playbooks only** in Remediation. This also stops new requests for AI remediation, but not for reading documents.

## Next step

Use AI to [create a compliance pack](../compliance.md#create-a-pack-from-a-document), or choose how it is used in [Remediation](../remediation.md#choose-how-ai-is-used).
