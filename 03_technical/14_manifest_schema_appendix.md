# Manifest Schema Appendix

## Purpose

This document provides practical schema examples for Pedigree's core governance objects.

Use opaque IDs as primary keys. Names and slugs are display fields.

## Human Manifest

```yaml
human_manifest:
  human_id: "uuid-human-91b2"
  display_name: "Robert Kim"
  display_slug: "robert_kim"
  title: "Director, Finance"
  department_id: "uuid-dept-finance"
  manager_human_id: "uuid-human-manager"
  employment_status: "active"
  version: 3
  valid_from: "2026-05-27T00:00:00Z"

  authority_ceiling:
    can_create_vendors: true
    can_modify_vendor_bank_details: false
    can_release_payments: false
    payment_approval_limit_usd: 10000

  responsibility_refs:
    - "uuid-resp-vendor-onboarding"
    - "uuid-resp-invoice-exception-review"

  agent_refs:
    - "uuid-agent-invoice-exception-summary"

  integrity:
    manifest_hash: "sha256:..."
    previous_manifest_hash: "sha256:..."
```

## Responsibility Manifest

```yaml
responsibility_manifest:
  responsibility_id: "uuid-resp-7f3a"
  display_slug: "finance.invoice_exception_review"
  display_name: "Invoice Exception Review"
  owner_human_id: "uuid-human-91b2"
  department_id: "uuid-dept-finance"
  business_outcome: "Resolve invoice exceptions before payment release."
  risk_tier: "high"
  lifecycle_state: "active_responsibility_manifest"
  version: 4

  delegatable_tasks:
    - task_id: "uuid-task-collect-context"
      display_name: "Collect invoice and purchase order context"
      max_autonomy: "read_only"
      allowed_data_classes:
        - invoice
        - purchase_order
    - task_id: "uuid-task-draft-summary"
      display_name: "Draft invoice exception summary"
      max_autonomy: "draft"

  non_delegatable_tasks:
    - display_name: "Approve invoice for payment"
      reason: "Financial approval requires human accountability."
    - display_name: "Modify vendor bank details"
      reason: "High-risk financial data change."
    - display_name: "Release payment"
      reason: "Payment execution requires explicit human approval."

  approval_model:
    accountable_owner_attested_by: "uuid-human-owner"
    manager_approved_by: "uuid-human-manager"
    control_owner_reviewed_by: "uuid-human-compliance"
    security_reviewed_by: "uuid-human-security"

  evidence_required:
    - invoice_id
    - purchase_order_id
    - vendor_id
    - exception_reason
    - draft_summary
    - human_approval_event
    - evidence_object_hash
    - manifest_version_hash

  sod_constraints:
    - conflict_id: "sod_vendor_create_invoice_approve"
      severity: "high"

  integrity:
    manifest_hash: "sha256:..."
    previous_manifest_hash: "sha256:..."
    source_event_ids:
      - "event-responsibility-manager-approved"
```

## Responsibility Context Pack

```yaml
responsibility_context_pack:
  context_pack_id: "uuid-context-482a"
  responsibility_id: "uuid-resp-7f3a"
  manifest_version: 4

  approved_sources:
    - source_id: "salesforce_account_record"
      access_rule: "assigned_accounts_only"
    - source_id: "finance_sop"
      access_rule: "department_approved"
    - source_id: "approval_matrix"
      access_rule: "current_version_only"

  restricted_sources:
    - "employee_hr_data"
    - "legal_settlement_notes"
    - "unapproved_slack_channels"

  retrieval_rules:
    - "Only retrieve records related to the selected responsibility."
    - "Cite source records in output."
    - "Do not retrieve unrelated customer or employee data."

  evidence_required:
    - source_record_ids
    - retrieval_query_hash
    - retrieved_context_hash
    - generated_summary_hash
    - human_review_event
```

## Agent Manifest

```yaml
agent_manifest:
  agent_id: "uuid-agent-38d2"
  display_name: "Invoice Exception Summary Agent"
  owner_human_id: "uuid-human-91b2"
  responsibility_id: "uuid-resp-7f3a"
  delegated_task_ids:
    - "uuid-task-collect-context"
    - "uuid-task-draft-summary"
    - "uuid-task-route-packet"

  runtime:
    target: "claude"
    recommended_model: "claude-sonnet"
    deployment_mode: "manual_copy_paste"

  identity:
    identity_type: "oidc_service_identity"
    issuer: "customer_idp_with_pedigree_policy_metadata"
    subject: "agent/uuid-agent-38d2"
    credential_expiry: "2026-08-27T00:00:00Z"
    rotation_policy: "90_days"
    revocation_supported: true
    trust_anchor: "customer-entra-or-okta-tenant"
    manifest_claim_hash: "sha256:..."

  allowed_tools:
    - tool_id: "tool_netsuite_invoices_read"
      instance: "netsuite_prod_customer"
      scopes:
        - invoice.read
        - purchase_order.read
      rate_limit: "60_per_minute"

  blocked_actions:
    - approve_invoice
    - modify_vendor_bank_details
    - release_payment

  approval_required:
    - before_external_send
    - before_financial_action
    - before_exception_override

  evidence_policy:
    log_tool_calls: true
    hash_prompt_context: true
    hash_outputs: true
    export_to_customer_siem: true
    prompt_context_hash_field: "prompt_context_hash"
    output_hash_field: "agent_output_hash"
    tool_request_hash_field: "tool_request_hash"
    audit_event_hash_field: "audit_event_hash"
```

## Audit Event

```yaml
audit_event:
  event_id: "uuid-event-555"
  event_type: "policy.evaluated"
  timestamp: "2026-05-27T10:15:00Z"
  actor_type: "agent"
  actor_id: "uuid-agent-38d2"
  human_owner_id: "uuid-human-91b2"
  responsibility_id: "uuid-resp-7f3a"
  agent_manifest_version: 2
  requested_action: "release_payment"
  decision: "blocked"
  reason: "Payment release is outside delegated task scope."
  evidence:
    tool_request_hash: "sha256:..."
    prompt_context_hash: "sha256:..."
    audit_event_hash: "sha256:..."
```
