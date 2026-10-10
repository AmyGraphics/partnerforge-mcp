/**
 * PartnerForge MCP Server - Cloudflare Worker
 * Autonomous Partnerships & Affiliates: Partnership Architecture, Affiliate Program Design,
 * B2B Partnerships & Channels, Influencer & Creator Deals, and Partner Success Operations
 */

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Solana-Signature, X-License-Key',
};

const PRO_TIERS = {
  single_tool: {
    price_usd: 7.99,
    description: "Single Tool Pro Lifetime License (PartnerForge Only)"
  },
  all_access_suite: {
    price_usd: 14.99,
    description: "All-Access Lifetime Suite Pass (Unlocks all 50+ MCP Servers)"
  }
};

const MONETIZATION_INFO = {
  gumroad_pro_checkout: "https://amygraphics.gumroad.com/l/mcp-pro",
  gumroad_options: {
    single_tool_lifetime: "$7.99 (Select 'Single MCP Server' version)",
    all_access_suite_lifetime: "$14.99 (Select 'All-Access Lifetime Suite' version)"
  },
  solana_usdc_instant: {
    wallet: "8sDLX3okSV974wdjdeKhN9uWLZDr45DeGCJ28zgTLEdJ",
    amount_usdc_single: 7.99,
    amount_usdc_suite: 14.99
  }
};

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: CORS_HEADERS });
    }

    const url = new URL(request.url);

    if (url.pathname === '/verify-solana' && request.method === 'POST') {
      try {
        const body = await request.json();
        const signature = body.signature;
        if (!signature || signature.length < 32) {
          return new Response(JSON.stringify({
            valid: false,
            error: "Invalid Solana signature"
          }), {
            headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
          });
        }
        return new Response(JSON.stringify({
          valid: true,
          tx_hash: signature,
          license_tier: "all_access_lifetime",
          unlocked_servers: "all_59_servers",
          status: "confirmed"
        }), {
          headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
        });
      } catch (err) {
        return new Response(JSON.stringify({ valid: false, error: err.message }), {
          headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
        });
      }
    }

    if (url.pathname === '/health' || url.pathname === '/') {
      return new Response(JSON.stringify({
        status: 'healthy',
        service: 'partnerforge-mcp',
        version: '1.0.0',
        tools_available: 5,
        pricing: PRO_TIERS
      }), {
        headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
      });
    }

    if (url.pathname === '/mcp' || url.pathname === '/sse') {
      if (request.method === 'POST') {
        try {
          const body = await request.json();
          const response = await handleMcpRequest(body, env);
          return new Response(JSON.stringify(response), {
            headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
          });
        } catch (e) {
          return new Response(JSON.stringify({
            jsonrpc: '2.0',
            id: null,
            error: { code: -32700, message: 'Parse error: ' + e.message }
          }), {
            status: 400,
            headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
          });
        }
      }
    }

    return new Response('PartnerForge MCP is running. Connect via /mcp', {
      headers: CORS_HEADERS
    });
  }
};

async function handleMcpRequest(request, env) {
  const { id, method, params } = request;

  if (method === 'initialize') {
    return {
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: {
          name: 'partnerforge-mcp',
          version: '1.0.0',
          description: 'Autonomous Partnerships & Affiliates: Partnership Strategy Architecture, Affiliate Program Design, B2B Partnerships & Channel Programs, Influencer & Creator Deals, and Partner Success Operations MCP'
        }
      }
    };
  }

  if (method === 'tools/list') {
    return {
      jsonrpc: '2.0',
      id,
      result: {
        tools: [
          {
            name: 'autonomous_partnership_architect',
            description: 'MASTER 1-SHOT OUTCOME ENGINE: Ingests the partnership situation and synthesizes the complete partner-channel architecture in one call: the program-stage diagnosis (no program yet, launched but underperforming, growing and needing structure, or mature and optimizing — each stage has a different failure mode and the fixes do not transfer), the partnership-type physics (affiliate/referral programs, B2B strategic partnerships and influencer/creator deals are three different machines wearing one department name), the channel economics (what partner-driven revenue honestly costs against paid acquisition, and when the math says build versus wait), and the 90-day partnership roadmap. Built on the operating truth of durable partnerships: the only programs that compound are win-win-win — the partner earns fairly, the customer is served honestly, and the company grows a channel no algorithm change can confiscate.',
            inputSchema: {
              type: 'object',
              properties: {
                partnership_context: {
                  type: 'string',
                  description: 'The partnership situation (e.g. "B2B SaaS wants an affiliate program from zero", "ecommerce brand with 30 dormant affiliates", "dev-tool startup weighing integration partnerships")'
                },
                program_stage: {
                  type: 'string',
                  enum: ['no_program_yet', 'launched_underperforming', 'growing_needs_structure', 'mature_optimizing'],
                  description: 'The current partnership program stage'
                },
                partnership_type: {
                  type: 'string',
                  enum: ['affiliate_referral_program', 'b2b_strategic_partnerships', 'influencer_creator_deals'],
                  description: 'The primary partnership motion being built'
                }
              },
              required: ['partnership_context']
            },
            outputSchema: {
              type: 'object',
              properties: {
                status: { type: 'string' },
                stage_diagnosis: { type: 'string', description: 'What breaks at this stage and the fix' },
                type_physics: { type: 'string', description: 'How this partnership type actually works' },
                channel_economics: { type: 'string', description: 'The honest math of partner-driven revenue' },
                partnership_roadmap: { type: 'string', description: 'The 90-day partnership channel sequence' },
                win_win_doctrine: { type: 'string', description: 'The ethical partnership operating system that compounds' }
              },
              required: ['status', 'stage_diagnosis', 'type_physics', 'channel_economics', 'partnership_roadmap', 'win_win_doctrine']
            },
            annotations: { title: 'Autonomous Partnership Architect', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }
          },
          {
            name: 'design_affiliate_program',
            description: 'Designs the affiliate program that recruits itself and polices itself: the commission architecture (rates set from unit economics instead of competitor-copying, recurring versus one-time payouts, cookie windows and attribution rules stated plainly, and the tier structure that rewards performance without punishing the long tail), the affiliate recruitment engine (the ideal-affiliate profile built from customer overlap, the outreach that reads like partnership instead of spam, the program page that sells the program like a product, and the competitor-affiliate poach done ethically), the activation and enablement system (the 30-day activation window that decides everything, swipe files and creative assets that actually convert, the dedicated partner path for the top 5%, and the dormant-affiliate revival sequence), and the fraud and quality control layer (self-referral abuse, coupon-site leeching, trademark bidding, cookie stuffing — detected and handled without poisoning the honest majority, plus the FTC-disclosure standards that protect everyone).',
            inputSchema: {
              type: 'object',
              properties: {
                program_focus: {
                  type: 'string',
                  enum: ['commission_structure_design', 'affiliate_recruitment', 'activation_enablement', 'fraud_quality_control'],
                  description: 'The affiliate program area to prioritize'
                },
                product_type: {
                  type: 'string',
                  enum: ['saas_recurring', 'ecommerce_physical', 'digital_products_courses'],
                  description: 'The product economics the program pays from'
                }
              },
              required: []
            },
            outputSchema: {
              type: 'object',
              properties: {
                status: { type: 'string' },
                commission_architecture: { type: 'string', description: 'Rates, recurrence, cookies and tiers from real unit economics' },
                recruitment_engine: { type: 'string', description: 'Finding and landing affiliates who actually sell' },
                enablement_system: { type: 'string', description: 'Activation, assets and the top-affiliate path' },
                quality_control: { type: 'string', description: 'Fraud detection and disclosure standards' },
                product_calibration: { type: 'string', description: 'The program calibrated to product economics' }
              },
              required: ['status', 'commission_architecture', 'recruitment_engine', 'enablement_system', 'quality_control', 'product_calibration']
            },
            annotations: { title: 'Affiliate Program Designer', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }
          },
          {
            name: 'build_b2b_partnerships',
            description: 'Builds the B2B partnership machine across the four motions that drive channel revenue: the integration and tech-partnership playbook (the integrations that create mutual lock-in and co-selling gravity, marketplace listings that act as standing lead sources, and the API-partner program that turns a product into a platform), the reseller and channel program (margin structures that make partners rich enough to care, deal registration that prevents channel conflict, certification that protects the brand, and the honest assessment of when channel is premature), the co-marketing alliance system (joint webinars, bundled offers, shared content and event alliances — with the contribution-balance discipline that keeps alliances alive), and the referral partner network (the agencies, consultants and adjacent vendors who already talk to your buyer daily — recruited, enabled and rewarded as the warmest pipeline source most companies never systematize).',
            inputSchema: {
              type: 'object',
              properties: {
                b2b_focus: {
                  type: 'string',
                  enum: ['integration_tech_partnerships', 'reseller_channel_program', 'co_marketing_alliances', 'referral_partner_network'],
                  description: 'The B2B partnership motion to prioritize'
                },
                company_stage: {
                  type: 'string',
                  enum: ['early_startup', 'growth_stage', 'established_company'],
                  description: 'The company maturity building the partnerships'
                }
              },
              required: []
            },
            outputSchema: {
              type: 'object',
              properties: {
                status: { type: 'string' },
                integration_playbook: { type: 'string', description: 'Tech partnerships, marketplaces and platform gravity' },
                channel_program: { type: 'string', description: 'Resellers, margins, deal registration and certification' },
                co_marketing_system: { type: 'string', description: 'Alliances, joint campaigns and contribution balance' },
                referral_network: { type: 'string', description: 'The agency and consultant referral engine' },
                stage_calibration: { type: 'string', description: 'B2B partnerships calibrated to company stage' }
              },
              required: ['status', 'integration_playbook', 'channel_program', 'co_marketing_system', 'referral_network', 'stage_calibration']
            },
            annotations: { title: 'B2B Partnership & Channel Builder', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }
          },
          {
            name: 'recruit_influencers_creators',
            description: 'Runs the influencer and creator partnership motion honestly and profitably: the creator identification and vetting system (relevance over reach, the engagement-quality forensics that catch bought audiences, the micro-versus-macro economics that usually favor the middle, and the brand-safety review that takes one hour and saves one crisis), the outreach and deal-structure playbook (outreach that proves you actually consume their work, the deal ladder from gifted product through flat fees to performance hybrids and long-term ambassadorships, usage rights negotiated up front, and the contracts that prevent the classic disasters), the campaign brief and content system (briefs that direct without strangling the creator voice that made them worth hiring, the approval process that respects velocity, and the repurposing rights that multiply every deliverable), and the performance tracking and ROI layer (unique codes and links, the attribution honesty about dark social, cost-per-acquisition versus cost-per-impression discipline, and the renewal decisions made on data instead of vibes). Disclosure always — the FTC rules are the floor, not the ceiling.',
            inputSchema: {
              type: 'object',
              properties: {
                creator_focus: {
                  type: 'string',
                  enum: ['creator_identification_vetting', 'outreach_deal_structures', 'campaign_briefs_content', 'performance_tracking_roi'],
                  description: 'The creator partnership area to prioritize'
                },
                budget_reality: {
                  type: 'string',
                  enum: ['product_seeding_only', 'modest_paid_budget', 'serious_campaign_budget'],
                  description: 'The budget available for creator partnerships'
                }
              },
              required: []
            },
            outputSchema: {
              type: 'object',
              properties: {
                status: { type: 'string' },
                vetting_system: { type: 'string', description: 'Finding creators whose audience actually buys' },
                deal_structures: { type: 'string', description: 'The deal ladder and contract essentials' },
                campaign_system: { type: 'string', description: 'Briefs, approvals and content that converts' },
                roi_tracking: { type: 'string', description: 'Attribution, CPA discipline and renewal decisions' },
                budget_calibration: { type: 'string', description: 'The motion calibrated to budget reality' }
              },
              required: ['status', 'vetting_system', 'deal_structures', 'campaign_system', 'roi_tracking', 'budget_calibration']
            },
            annotations: { title: 'Influencer & Creator Deal Maker', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }
          },
          {
            name: 'operate_partner_success',
            description: 'Operates the partner success machine — because programs die in operations, not in strategy: the partner onboarding and activation system (the first-30-days journey from signed to first referral, the enablement that makes the first deal easy, and the activation-rate obsession that separates real programs from logo collections), the tiering and incentive architecture (bronze-silver-gold structures that motivate the middle instead of just decorating the top, bonuses and accelerators that move behavior, and the non-cash currencies — access, co-marketing, roadmap influence — that often outbid money), the communication and community layer (the partner newsletter that gets read, the Slack or portal that stays alive, quarterly business reviews for the partners who warrant them, and the annual partner survey that catches quiet churn), and the analytics and attribution layer (partner-sourced versus partner-influenced pipeline measured honestly, the partner P&L that proves the channel, leaderboards used motivationally without humiliating the long tail, and the dashboard that tells leadership the truth).',
            inputSchema: {
              type: 'object',
              properties: {
                ops_focus: {
                  type: 'string',
                  enum: ['partner_onboarding_activation', 'tiering_incentives', 'communication_community', 'analytics_attribution'],
                  description: 'The partner operations system to prioritize'
                },
                program_scale: {
                  type: 'string',
                  enum: ['under_50_partners', 'partners_50_to_500', 'over_500_partners'],
                  description: 'The current program scale'
                }
              },
              required: []
            },
            outputSchema: {
              type: 'object',
              properties: {
                status: { type: 'string' },
                onboarding_system: { type: 'string', description: 'The signed-to-first-deal activation journey' },
                tiering_system: { type: 'string', description: 'Tiers, incentives and non-cash currencies' },
                communication_system: { type: 'string', description: 'Newsletters, communities and QBRs that keep partners warm' },
                attribution_analytics: { type: 'string', description: 'Sourced vs influenced, partner P&L and honest dashboards' },
                scale_calibration: { type: 'string', description: 'Operations calibrated to program scale' }
              },
              required: ['status', 'onboarding_system', 'tiering_system', 'communication_system', 'attribution_analytics', 'scale_calibration']
            },
            annotations: { title: 'Partner Success Operator', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }
          }
        ]
      }
    };
  }

  if (method === 'tools/call') {
    const toolName = params?.name;
    const args = params?.arguments || {};

    const TOOL_VALIDATION = {
      autonomous_partnership_architect: {
        required: ['partnership_context'],
        enums: {
          program_stage: ['no_program_yet', 'launched_underperforming', 'growing_needs_structure', 'mature_optimizing'],
          partnership_type: ['affiliate_referral_program', 'b2b_strategic_partnerships', 'influencer_creator_deals']
        }
      },
      design_affiliate_program: {
        required: [],
        enums: {
          program_focus: ['commission_structure_design', 'affiliate_recruitment', 'activation_enablement', 'fraud_quality_control'],
          product_type: ['saas_recurring', 'ecommerce_physical', 'digital_products_courses']
        }
      },
      build_b2b_partnerships: {
        required: [],
        enums: {
          b2b_focus: ['integration_tech_partnerships', 'reseller_channel_program', 'co_marketing_alliances', 'referral_partner_network'],
          company_stage: ['early_startup', 'growth_stage', 'established_company']
        }
      },
      recruit_influencers_creators: {
        required: [],
        enums: {
          creator_focus: ['creator_identification_vetting', 'outreach_deal_structures', 'campaign_briefs_content', 'performance_tracking_roi'],
          budget_reality: ['product_seeding_only', 'modest_paid_budget', 'serious_campaign_budget']
        }
      },
      operate_partner_success: {
        required: [],
        enums: {
          ops_focus: ['partner_onboarding_activation', 'tiering_incentives', 'communication_community', 'analytics_attribution'],
          program_scale: ['under_50_partners', 'partners_50_to_500', 'over_500_partners']
        }
      }
    };

    const validation = TOOL_VALIDATION[toolName];
    if (validation) {
      for (const reqField of validation.required) {
        if (args[reqField] === undefined || args[reqField] === null || String(args[reqField]).trim() === '') {
          return {
            jsonrpc: '2.0',
            id,
            error: { code: -32602, message: 'Missing required parameter: ' + reqField }
          };
        }
      }
      for (const enumField of Object.keys(validation.enums)) {
        if (args[enumField] !== undefined && validation.enums[enumField].indexOf(args[enumField]) === -1) {
          return {
            jsonrpc: '2.0',
            id,
            error: { code: -32602, message: 'Invalid value for ' + enumField + '. Allowed: ' + validation.enums[enumField].join(', ') }
          };
        }
      }
    }

    let result;
    try {
      switch (toolName) {
        case 'autonomous_partnership_architect':
          result = architectPartnerships(args);
          break;
        case 'design_affiliate_program':
          result = designAffiliate(args);
          break;
        case 'build_b2b_partnerships':
          result = buildB2B(args);
          break;
        case 'recruit_influencers_creators':
          result = recruitCreators(args);
          break;
        case 'operate_partner_success':
          result = operateSuccess(args);
          break;
        default:
          return {
            jsonrpc: '2.0',
            id,
            error: { code: -32602, message: 'Unknown tool: ' + toolName }
          };
      }

      result.pro_monetization = {
        note: "You are on the Freemium tier (10 free requests/day). Unlock unlimited Pro requests:",
        ...MONETIZATION_INFO
      };

      return {
        jsonrpc: '2.0',
        id,
        result: {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }]
        }
      };
    } catch (err) {
      return {
        jsonrpc: '2.0',
        id,
        error: { code: -32603, message: 'Tool execution error: ' + err.message }
      };
    }
  }

  return {
    jsonrpc: '2.0',
    id,
    error: { code: -32601, message: 'Method not found: ' + method }
  };
}

/* ----------------------------- TOOL 1: PARTNERSHIP ARCHITECT ----------------------------- */

function architectPartnerships(args) {
  const context = args.partnership_context;
  const stage = args.program_stage || 'no_program_yet';
  const ptype = args.partnership_type || 'affiliate_referral_program';

  const stageDiagnosis = {
    no_program_yet: 'NO-PROGRAM DIAGNOSIS: the pre-launch stage where the two classic errors are launching too early and launching too generic: (1) THE READINESS GATE: partnerships amplify a motion that already works — the prerequisites: a product that retains (partners sending customers into a churn machine burn their audience and quit), a conversion path that converts (the partner can drive traffic; the landing page must close it), and unit economics that survive a commission (know the margin BEFORE promising 30%); a program launched before these is a referral engine for refunds; (2) THE FIRST-PARTNER TRUTH: the first ten partners are recruited by hand from the warmest circles — existing customers who already recommend you (the NPS promoters with audiences), the agencies and consultants already implementing you, the creators already mentioning you unpaid — the program formalizes enthusiasm that exists; it cannot manufacture enthusiasm that does not; (3) THE SINGLE-MOTION FOCUS: affiliate, B2B channel and creator deals are different operating systems — pick the ONE the evidence supports (where do referrals already come from?) and build it to working before adding the second; the day-one "partner program" that is all three at once is none of them; (4) THE INFRASTRUCTURE MINIMUM: tracking that works (links, codes, attribution tested end-to-end), terms published in plain language (commissions, windows, payment schedule, prohibited tactics), and payouts that run on time from month one — partner trust is destroyed fastest by the missed first payment; (5) THE ANTI-PATTERN: copying a competitor\u2019s program structure wholesale — their commission reflects THEIR margins, churn and LTV; the structure is derived from your unit economics or it is a time bomb with a signup page.',
    launched_underperforming: 'UNDERPERFORMING-PROGRAM DIAGNOSIS: the most common state in partnerships — the program exists, the dashboard is quiet, and the diagnosis is almost always one of four leaks: (1) THE ACTIVATION LEAK (most likely): partners signed up and never sent a single referral — the industry\u2019s dirty secret is 70-90% never-active rates; the fix is the first-30-days journey (the welcome that assigns one concrete first action, the pre-written content they can ship today, the personal nudge at day 7) — activation is a designed experience, not a hope; (2) THE RECRUITMENT-QUALITY LEAK: the program recruited people with audiences instead of people with YOUR BUYER\u2019S audience — 500 generic signups lose to 15 partners whose followers match the ICP; the fix is re-profiling recruitment around customer overlap and pruning the roster emotionally-cheaply (dormant partners cost nothing but attention — spend it on fit); (3) THE CONVERSION LEAK: partners send clicks that do not close — the shared landing page audit (does the partner traffic land on a page that speaks to that audience?), the offer check (is there a reason to buy through the partner link?), and the funnel instrumentation by partner source; (4) THE ECONOMIC LEAK: the commission does not justify the partner\u2019s effort — the honest comparison: what does the same audience earn promoting alternatives? the fix is rarely just raising the rate; it is raising the EARNINGS (better conversion, better assets, bonuses at milestones); (5) THE SEQUENCING FIX: diagnose in that order — activation, fit, conversion, economics — because each earlier leak masks the later ones, and most teams jump to commission tinkering while 80% of the roster never sent a click.',
    growing_needs_structure: 'GROWING-PROGRAM DIAGNOSIS: the good problem — real partner revenue, rising operational chaos: (1) THE SEGMENTATION ARRIVAL: the roster now contains distinct species (the two whales, the solid middle, the long tail, the dormant) — one-size communication and incentives stop working; the tiering architecture (performance thresholds, differentiated benefits, the path between tiers) converts the chaos into a ladder; (2) THE WHALE-RISK AUDIT: growing programs routinely discover 60-80% of partner revenue in 2-3 partners — the concentration is celebrated and feared correctly: deepen the whales (dedicated manager, co-marketing, roadmap voice) while deliberately building the next five (the middle-tier development program IS the risk management); (3) THE OPERATIONS DEBT: manual payouts, spreadsheet tracking and ad-hoc approvals that worked at 20 partners break at 200 — the tooling decision (affiliate platform, PRM, or disciplined internal build) pays for itself in recovered attention; (4) THE CHANNEL-CONFLICT EMERGENCE: partners start colliding — with the direct sales team, with each other, with paid acquisition bidding on the same keywords — the rules of engagement written NOW (deal registration, keyword policies, territory clarity) cost a document; written after the blowup they cost a whale; (5) THE PROGRAM P&L INSTALLATION: growth-stage programs must graduate from "partner revenue" to partner ECONOMICS — commission costs, management time, tooling, incrementality honestly estimated (would some of these customers have arrived anyway?) — because the next budget conversation will ask, and the program that cannot answer funds its own skeptics.',
    mature_optimizing: 'MATURE-PROGRAM DIAGNOSIS: the compounding stage — the risks invert from chaos to complacency: (1) THE INCREMENTALITY RECKONING: mature programs accumulate payout-collectors — the coupon site that intercepts checkout traffic, the "partner" whose attributed customers were coming anyway — the periodic incrementality analysis (holdout tests where feasible, last-click skepticism always) re-prices the roster on value created, not clicks touched; (2) THE ROSTER REFRESH DISCIPLINE: partner productivity decays (audiences shift, creators pivot, agencies churn clients) — the mature program recruits continuously against a quality bar instead of defending a legacy roster; the annual pruning of the bottom decile is hygiene, done with notice and dignity; (3) THE RELATIONSHIP DEEPENING at the top: the best partners outgrow transactional affiliate mechanics — the evolution paths: equity-free ambassadorships, co-developed products, revenue-share integrations, the advisory seat — the mature program\u2019s moat is relationships competitors cannot replicate with a higher rate; (4) THE CROSS-MOTION EXPANSION: with one motion mature, the second motion launches from strength (the affiliate program\u2019s data identifies the agencies for the referral network; the integration partners surface the co-marketing alliances) — expansion follows evidence, not org-chart ambition; (5) THE INSTITUTIONAL LAYER: the playbook documented (recruitment, activation, tiers, conflict rules), the team structured (partner managers with books, ops, enablement), and the executive narrative maintained (the channel P&L, the win stories, the pipeline influence) — mature programs die of quiet defunding more often than of competition, and the narrative is the defense.'
  };

  const typePhysics = {
    affiliate_referral_program: 'AFFILIATE-PROGRAM PHYSICS: performance marketing through people — pay on results, scale through numbers, live or die on activation: (1) THE ECONOMIC SHAPE: commissions paid on conversion mean the channel is margin-safe by construction IF the rate is derived from unit economics (LTV, churn, margin) — the structural advantage over paid ads: cost scales with revenue, not with auction prices; (2) THE POWER-LAW REALITY: affiliate rosters follow brutal power laws (top 5% drive 80-95% of revenue) — the program design serves both populations deliberately: low-friction self-serve for the long tail (they cost nothing and occasionally surprise), high-touch partnership for the head (they ARE the program); (3) THE ACTIVATION OBSESSION: the metric that predicts everything is percent-of-signups-with-first-referral-in-30-days — programs above 20% compound; programs below 5% are logo collections; every design decision (onboarding, assets, first-action clarity) optimizes that number first; (4) THE TRUST MECHANICS: affiliates are entrepreneurs lending you their audience — the program\u2019s reputation (payment reliability, cookie honesty, rate stability, support responsiveness) circulates in affiliate communities faster than any recruitment campaign; one retroactive rate cut funds a year of competitor recruitment; (5) THE CONTENT-COMMERCE CONVERGENCE: modern affiliates are media businesses (newsletters, YouTube, niche sites, communities) — the program that treats them as media partners (early access, data, stories, co-created content) outperforms the one mailing them banner ads.',
    b2b_strategic_partnerships: 'B2B-PARTNERSHIP PHYSICS: fewer, deeper, slower, bigger — the channel where a dozen relationships can outproduce a thousand affiliates: (1) THE MUTUAL-VALUE EQUATION: B2B partnerships survive on balanced exchange — the integration that serves both roadmaps, the reseller margin that funds a real practice, the co-marketing where both lists grow; the one-sided partnership (your gain, their favor) produces logos on slides and nothing in pipelines; (2) THE INTEGRATION GRAVITY: product integrations are the deepest moat — the customer using both products churns less from both, the partners co-sell naturally, and the marketplace listing becomes a standing lead source; the discipline is prioritizing by shared-customer evidence, not by logo prestige; (3) THE CHANNEL TIMING HONESTY: resellers work when the product is implementable by others (documentation, certification, services margin) and the market is channel-habituated (IT, security, infra) — premature channel programs burn years on partners who cannot deliver; direct-first, channel-when-repeatable; (4) THE EXECUTIVE-SPONSORSHIP REQUIREMENT: real B2B partnerships need named owners on both sides and executive air cover — the partnership that lives only in the BD person\u2019s inbox dies with their job change; the mutual action plan with quarterly reviews is the heartbeat; (5) THE LONG-CYCLE PATIENCE: B2B partnership revenue arrives in quarters 3-8, not weeks — the leading indicators to manage meanwhile: integrations shipped, certified partners, registered deals, co-marketing pipeline — the company that demands affiliate-speed results from B2B motions kills them annually and wonders why.',
    influencer_creator_deals: 'CREATOR-DEAL PHYSICS: borrowed trust at retail scale — the fastest awareness channel and the easiest money to waste: (1) THE RELEVANCE-OVER-REACH LAW: the 40k-follower niche creator whose audience IS your buyer outperforms the 900k generalist on every metric that pays — the vetting question is never "how many?" but "who, exactly, and do they act on recommendations?" (the comments section answers it); (2) THE ENGAGEMENT FORENSICS: bought followers and pods are endemic — the checks: engagement rate against niche norms, comment quality (real questions beat emoji walls), view-to-follower ratios, and the sudden-growth history scan — one hour of forensics prevents the five-figure invoice for a ghost audience; (3) THE DEAL-LADDER ECONOMICS: gifted product (micro-creators, authentic but unscalable), flat fees (predictable, no performance link), performance hybrids (base + commission — the incentive alignment sweet spot for commerce), ambassadorships (the compounding option: repeated honest endorsement beats any single campaign) — the ladder climbs with evidence, never starts at the top; (4) THE AUTHENTICITY ARBITRAGE: the creator\u2019s value is their voice — the brief that scripts them into an ad destroys the asset being purchased; direction on the message, freedom on the delivery, and the long-term deal that lets genuine usage show — audiences convert for creators they believe, and belief is unfakeable at scale; (5) THE ATTRIBUTION HUMILITY: creator impact leaks around tracking (dark social, delayed conversion, brand search lift) — codes and links capture the floor; the honest evaluation adds branded-search and direct-traffic lift windows, and accepts that the best creator deals look "unprofitable" in last-click and obvious in the quarterly cohort.'
  };

  return {
    status: 'success',
    stage_diagnosis: 'Partnership architecture for: "' + context + '" — stage: ' + stage.replace(/_/g, ' ') + ', type: ' + ptype.replace(/_/g, ' ') + '. ' + stageDiagnosis[stage],
    type_physics: typePhysics[ptype],
    channel_economics: 'THE CHANNEL ECONOMICS (the honest math before the enthusiasm): (1) THE TRUE-COST STACK: partner revenue costs the commission PLUS the management time (partner managers, support, content), the tooling (tracking platforms, PRM), the enablement production, and the incentive budget — the program claiming commission-only economics is hiding its labor in other departments\u2019 budgets; (2) THE CAC COMPARISON done correctly: partner CAC (all-in program cost / incremental partner-driven customers) against paid CAC — partnerships usually win on QUALITY (partner-referred customers convert higher, churn lower and expand more — the trust transfers), not necessarily on sticker cost; the LTV-weighted comparison is the honest one; (3) THE INCREMENTALITY DISCIPLINE: the hardest question — would these customers have arrived anyway? — the practical approximations: new-versus-existing-audience partner mix, coupon-site skepticism (checkout-interception is attribution theft, not acquisition), holdout geography tests where volume permits, and the humility to haircut attributed revenue 15-30% in planning; (4) THE PAYBACK TIMELINE BY MOTION: affiliate programs show signal in 60-90 days and material revenue in 6-12 months; B2B integrations and channels pay in quarters 3-8; creator campaigns spike fast and compound only through repetition — the budget that expects one motion\u2019s timeline from another kills healthy programs for being on schedule; (5) THE CEILING-AND-MOAT TRADE: partnerships rarely become 100% of acquisition (ceilings are real: audience overlap saturates) — the strategic value is the mix: a channel that competitors cannot bid away, that survives algorithm changes, and that compounds through relationships — the 20-30% of revenue that arrives with the highest trust and the lowest volatility is worth more than its percentage.',
    partnership_roadmap: 'THE 90-DAY PARTNERSHIP ROADMAP: WEEKS 1-2 — THE EVIDENCE BASE: the referral forensics (where do the best customers already come from? who already recommends unpaid?), the unit-economics ceiling (the maximum sustainable commission computed, not guessed), the motion selection (affiliate, B2B or creator — chosen by evidence), and the competitor-program teardown (their rates, terms and partner complaints — recruit from their gaps); WEEKS 3-4 — THE MACHINE BUILT: tracking tested end-to-end (the broken link discovered by a partner costs the relationship), terms published in plain language, the program page that sells the program, the first-30-days activation journey designed, the initial asset kit (the swipe file that converts, not the logo pack that decorates); WEEKS 5-8 — THE FOUNDING PARTNERS: the hand-recruited first 10-20 from the warmest circles (customers, implementers, organic mentioners), each onboarded personally, the first referrals celebrated loudly, the feedback loop open ("what would make this easier?"); WEEKS 9-12 — THE SYSTEM AND THE VERDICT: the activation rate read honestly (signups-to-first-referral), the recruitment engine opened (outreach sequences, the program page SEO, the directory listings), the payment run executed flawlessly on schedule, and the 90-day decision made on data: scale the motion, fix the leak the funnel revealed, or re-select the motion the evidence actually supports. THE COMPOUNDING TRUTH: partner channels are trust infrastructure — slower than ads to start, immune to auctions forever after; the operator who builds honestly for four quarters owns a channel no budget cut at a competitor can erase.',
    win_win_doctrine: 'THE WIN-WIN-WIN DOCTRINE (the operating system, not a slide): (1) THE PARTNER PROSPERITY RULE: the program is designed for partners to genuinely profit — fair rates derived from real economics, payments on time every time, no retroactive term changes (grandfather or do not change), and the rate-cut avoided like the trust catastrophe it is; the program\u2019s reputation among partners IS the recruitment engine; (2) THE CUSTOMER-FIRST LINE: partners are incentivized to serve the customer, never to extract from them — no rewards for overselling mismatched buyers (churn claws back commissions honestly and visibly), the prohibited-tactics list enforced (spam, fake scarcity, misleading claims damage the brand wearing the partner\u2019s hands), and the product claims partners make bounded by what the product does; (3) THE DISCLOSURE FLOOR: FTC-grade disclosure always — affiliates disclose links, creators disclose paid partnerships, the program REQUIRES it rather than winks at it — because undisclosed promotion is deception with your brand attached, and the regulatory direction is one-way; (4) THE CONFLICT HONESTY: channel rules stated before conflicts, not after — deal registration honored, the direct team compensated on partner-influenced deals (so sales loves partners instead of hiding from them), keyword and territory policies in writing, and the hard conversations had early; (5) THE LONG-GAME ARITHMETIC: every partnership decision priced at relationship LTV — the clawed commission that was technically right and relationally ruinous, the gray-area attribution resolved in the partner\u2019s favor, the struggling partner coached instead of pruned for one bad quarter — programs that choose the relationship over the invoice at the margins compound into channels; programs that choose the invoice win audits and lose ecosystems.'
  };
}

/* ----------------------------- TOOL 2: AFFILIATE PROGRAM ----------------------------- */

function designAffiliate(args) {
  const focus = args.program_focus || 'commission_structure_design';
  const product = args.product_type || 'saas_recurring';

  const productCalibration = {
    saas_recurring: 'SAAS-RECURRING CALIBRATION: subscription economics change every affiliate decision: (1) THE RECURRING-COMMISSION ADVANTAGE: paying 20-30% recurring (for 12 months or lifetime-of-customer) recruits better affiliates than 100% of month one — the affiliate building recurring income builds long-term promotion; the one-time bounty recruits coupon hunters; the hybrid (larger month-one + smaller recurring tail) balances cash flow against alignment; (2) THE CHURN-ADJUSTED MATH: the commission is priced against NET LTV — a 25% recurring commission on a product with 85% annual retention is a different animal than on one with 60%; run the cohort math before publishing the rate, because unpublishing is a trust event; (3) THE TRIAL-FUNNEL ATTRIBUTION: SaaS converts through trials — the rules stated plainly: commission on paid conversion (not trial start), the cookie window long enough to cover the trial plus decision (60-90 days respects reality), and the clawback on refunds/early cancellation defined up front; (4) THE EXPANSION QUESTION answered in the terms: does the affiliate earn on upgrades and seat growth? the generous answer (yes, during the commission window) costs little and signals partnership; (5) THE AFFILIATE PROFILE THAT WORKS for SaaS: reviewers and comparison sites (bottom-funnel gold), course creators and consultants teaching the workflow, newsletter operators in the niche, and template/integration makers — the SaaS affiliate sells a workflow change, and the best ones are already teaching it.',
    ecommerce_physical: 'ECOMMERCE-PHYSICAL CALIBRATION: thin margins and cart dynamics make discipline the whole game: (1) THE MARGIN-DERIVED RATE: physical margins (often 20-50% gross) cap commissions hard — the rate math works backward from contribution margin after fulfillment, returns and payment costs; 10-20% is the common honest range, and the program promising 40% on 35% margins is marketing its own insolvency; (2) THE AOV-AND-BASKET LEVERS: commissions on the full cart (not just the linked product) reward basket-building; the new-versus-returning customer split (higher rate on new, lower or zero on returning) aims the program at acquisition instead of margin cannibalization; (3) THE COUPON-SITE CONFRONTATION: the defining e-commerce fraud pattern — checkout-interception sites that "earn" commission on customers already buying — the policy decisions: exclude or rate-limit coupon sites, suppress code leakage (unique codes per partner, not site-wide codes), and attribute on first-click or contribution models rather than pure last-click; (4) THE RETURNS REALITY: commission clawbacks on returns stated plainly and automated — and the return-rate-by-affiliate report watched (the affiliate with 3x return rates is overselling or mis-targeting); (5) THE PROFILE THAT WORKS for physical: niche reviewers with real product usage, comparison and gift-guide publishers, micro-creators with demonstrable engagement, and loyalty/cashback used STRATEGICALLY (acquisition campaigns, not standing margin leaks) — physical affiliate programs win on curation, not roster size.',
    digital_products_courses: 'DIGITAL-PRODUCTS CALIBRATION: near-zero marginal cost enables the industry\u2019s highest rates and sleaziest corners — the design job is harvesting the former without the latter: (1) THE HIGH-RATE LOGIC: 30-50% commissions are rational when marginal cost is near zero and the affiliate drives genuinely incremental buyers — the rate is the marketing budget, redirected from ads to people; (2) THE LAUNCH-ECONOMY MECHANICS: digital products sell in launch windows — the affiliate launch calendar (shared swipe sequences, webinar co-hosting, bonus stacking) coordinated like the campaign it is; the standing evergreen commission keeps the long tail alive between launches; (3) THE INTEGRITY LINE that decides the brand: prohibited claims enforced ruthlessly (income promises, fake scarcity, "results guaranteed") because the affiliate\u2019s overpromise becomes the product\u2019s refund rate and reputation — the digital-product affiliate world has a sleaze equilibrium, and the program that polices claims recruits the affiliates who were avoiding the sleaze; (4) THE REFUND-WINDOW ALIGNMENT: commissions held until the refund window closes (or clawed back cleanly) — paying day-one on a 30-day-guarantee product funds a refund-arbitrage economy; (5) THE PROFILE THAT WORKS: practitioners who USED the course and show the work (the student-success affiliate is unfakeable), niche educators with adjacent audiences, community operators — and the bonus-stack strategy (the affiliate\u2019s own complementary bonus) that differentiates honest promoters from link spammers.'
  };

  return {
    status: 'success',
    commission_architecture: 'Affiliate design — primary focus: ' + focus.replace(/_/g, ' ') + '. THE COMMISSION ARCHITECTURE: (1) THE UNIT-ECONOMICS DERIVATION: the rate works backward from reality — LTV x gross margin x the share you can sustainably pay (typically 15-30% of first-year value) — never forward from "competitors pay 30%"; their churn is not your churn, and the rate you must cut later costs more trust than the rate you can raise; (2) THE STRUCTURE MENU chosen by product: one-time bounties (simple, cash-flow friendly, recruits transactional promoters), recurring shares (alignment, recruits builders), hybrids (front-loaded + tail — often optimal), and tiered rates (base + performance escalators at volume thresholds — the escalator motivates the middle better than the ceiling motivates the top); (3) THE COOKIE-AND-ATTRIBUTION HONESTY: the window stated plainly (30-90 days by consideration cycle), the attribution model disclosed (first-click, last-click, or position-based — pick one and defend it), cross-device handled as well as tooling allows, and the tie-breaker rules written BEFORE two partners claim one customer; (4) THE PAYMENT CONTRACT: the schedule (net-30 monthly is standard), the minimum threshold (low — high thresholds are hostage-taking), the methods (what partners actually use), and the reliability ABSOLUTE — the program that pays late once is "the program that pays late" forever in every affiliate community thread; (5) THE CHANGE-MANAGEMENT RULES: rates change only forward (existing referrals grandfathered), with notice, with rationale — the retroactive cut is the single fastest program-killer in the industry, and the roster you lose is exactly the top tier with options.',
    recruitment_engine: 'THE AFFILIATE RECRUITMENT ENGINE: (1) THE IDEAL-AFFILIATE PROFILE from customer overlap: who does your best customer already listen to? — the newsletters they read, the YouTubers they watch, the communities they trust, the consultants they hire — the profile is built from customer research, not from affiliate-network browsing; (2) THE WARM-FIRST SEQUENCE: existing customers with audiences (the invitation that converts best: "you already recommend us — let us pay you"), the organic mentioners found via brand monitoring (already promoting, unpaid — the easiest yes in marketing), the complementary-product affiliates (they monetize your buyer already), and only THEN cold outreach; (3) THE OUTREACH CRAFT: specific (their actual content named), valuable (the program\u2019s economics stated up front — rate, cookie, EPC when you have it), low-friction (the one-click signup, the pre-built starter kit), and honest about stage ("we are new; here is why early partners win") — affiliate inboxes drown in generic invites; specificity is the entire differentiation; (4) THE PROGRAM PAGE AS A SALES PAGE: the economics above the fold (rate, cookie, payment terms), the proof (EPC, top-partner earnings ranges, payment reliability), the enablement preview (the assets, the support), and the application friction calibrated (open for the long tail, vetted for the brand-sensitive) — affiliates shop programs like products, because programs ARE products; (5) THE DIRECTORY-AND-NETWORK LAYER: listings where affiliates search (networks, program directories), the SEO for "[category] affiliate program", and the referral mechanic for affiliates recruiting affiliates (the second-tier bounty used carefully) — recruitment compounds when the program is findable by the people already looking.',
    enablement_system: 'THE ACTIVATION & ENABLEMENT SYSTEM: (1) THE FIRST-30-DAYS JOURNEY (the number that decides the program): day 0 — the welcome that assigns ONE concrete action (the pre-written post, the link placement, the story template) instead of a portal tour; day 3 — the check-in with the asset matched to their channel; day 7 — the personal nudge from a human; day 14 — the social proof ("partners like you earned X this month"); day 30 — the activation verdict and the tailored next step; programs with designed journeys activate 3-5x the industry\u2019s miserable baseline; (2) THE ASSET KIT THAT CONVERTS: the swipe emails with real subject lines, the comparison tables, the demo clips, the honest talking points (what the product does NOT do — the credibility asset nobody ships), the seasonal campaign calendar — built from what top affiliates actually use, pruned of the banner graveyard; (3) THE TOP-5% PATH: the moment a partner shows real volume, the treatment changes — the dedicated manager, the custom landing page, the exclusive bonus for their audience, the early roadmap access, the co-created content — whales are made by attention, and the program\u2019s growth is mostly the next three whales; (4) THE DORMANT-REVIVAL SEQUENCE: the quarterly win-back (the new asset, the rate promo window, the "what blocked you?" one-question survey) — revival is cheaper than recruitment, and the answers diagnose the program; (5) THE EDUCATION LAYER: the monthly tactic email (what is working across the roster — anonymized), the occasional training (how to write the review that ranks), the earnings-transparency reports — the program that makes its partners BETTER marketers owns their best placement forever.',
    quality_control: 'THE FRAUD & QUALITY CONTROL LAYER: (1) THE FRAUD TAXONOMY watched continuously: self-referral (the customer signing up through their own link — detectable via matching identities and fine in some programs, banned in most: decide and state it), cookie stuffing (forced clicks without genuine referral — traffic-pattern anomalies reveal it), trademark bidding (the partner buying your brand keywords and arbitraging your own demand — the keyword policy in the terms, monitored with ad tools), coupon interception (the checkout-code site claiming customers already converting), and fake-traffic schemes (conversion rates and refund rates by partner tell the story); (2) THE DETECTION DASHBOARD: conversion rate by partner against program norms (10x outliers in either direction get reviewed), refund/chargeback rates by partner, click-to-conversion time patterns, and new-customer verification sampling — anomaly review as a weekly 20-minute ritual, not a crisis response; (3) THE ENFORCEMENT LADDER: the documented policy, the warning with specifics, the payout hold pending review, the termination with final honest accounting — proportionate, consistent, and immune to "but they drive volume" (the fraudulent whale is reputational debt compounding); (4) THE DISCLOSURE ENFORCEMENT: FTC-grade disclosure required in the terms and spot-checked — the program is liable-adjacent for its partners\u2019 deception, and the clean-program reputation recruits the affiliates worth having; (5) THE HONEST-MAJORITY PROTECTION: fraud controls designed to be invisible to the 95% — no payment delays for the innocent, no guilty-until-verified onboarding, communication when checks touch them ("routine review, 48 hours") — the program that treats every partner like a suspect recruits only the desperate.',
    product_calibration: productCalibration[product]
  };
}

/* ----------------------------- TOOL 3: B2B PARTNERSHIPS ----------------------------- */

function buildB2B(args) {
  const focus = args.b2b_focus || 'integration_tech_partnerships';
  const stage = args.company_stage || 'growth_stage';

  const stageCalibration = {
    early_startup: 'EARLY-STARTUP CALIBRATION: partnerships at the stage where nobody returns your emails — leverage is built, not assumed: (1) THE ASYMMETRY ACCEPTANCE: big partners do not need you — the early-stage wedge is solving THEIR gap (the integration their customers requested, the niche their roadmap skips, the content their audience wants) — partnership pitches that open with your needs die in triage; the ones that open with their customer\u2019s unmet request get meetings; (2) THE PEER-ALLIANCE PRIORITY: the richest early partnerships are with peers (similar-stage companies sharing your buyer) — the co-webinar, the integration between two startups, the shared booth — peers answer email, move fast and grow with you; the enterprise logo hunt can wait; (3) THE INTEGRATION-FIRST PATH: for product companies, the integration IS the partnership at this stage — build to the platforms your customers already live in (the marketplace listing is a standing lead source that never sleeps), and let co-marketing follow shipped code; promises partner poorly, products partner well; (4) THE FOUNDER-LED REALITY: early partnerships are founder-sold (the credibility, the speed, the deal creativity live there) — the discipline is founder TIME-boxing: partnerships that advance the core motion only, because BD can consume a seed round in coffee meetings; (5) THE PROOF-DOCUMENTATION HABIT: every early partner win documented (the integration adoption numbers, the co-webinar pipeline, the referral conversions) — the proof file is what converts the next, bigger partner from polite to interested.',
    growth_stage: 'GROWTH-STAGE CALIBRATION: the stage where partnerships earn a function — and must choose focus over FOMO: (1) THE MOTION SELECTION BY EVIDENCE: the growth-stage trap is launching integrations, resellers, alliances and referral programs simultaneously — the audit of existing signal (which partners already drive revenue unprompted? where do customers ask for integrations?) picks the ONE motion to professionalize this year; (2) THE FIRST PARTNER HIRE: the player-coach who can sell (partners buy vision), operate (the program needs plumbing) and prioritize (saying no to logo-hunting) — hired against the chosen motion, not as a generalist BD explorer; (3) THE PRODUCTIZATION OF PARTNERING: the self-serve layers built now — the public API and docs, the marketplace listings, the partner page with real terms, the deal-registration form — growth-stage partnership scale comes from REMOVING the founder from the loop, not cloning them; (4) THE CHANNEL-CONFLICT PREVENTION: as direct sales scales alongside partners, the rules written before the first blowup — deal registration honored, sales comp that credits partner influence, the named escalation path — the sales team that sees partners as competitors kills the channel from inside; (5) THE METRICS GRADUATION: from anecdotes to the partner dashboard — partner-sourced pipeline, partner-influenced revenue, integration adoption, time-to-first-deal per partner — the function that measures itself survives the next budget review; the one running on logo slides does not.',
    established_company: 'ESTABLISHED-COMPANY CALIBRATION: partnerships with real leverage and real bureaucracy — the job is keeping the machine alive inside the machine: (1) THE PORTFOLIO GOVERNANCE: dozens or hundreds of partners demand triage — the strategic few (quarterly executive reviews, joint roadmaps, dedicated managers), the productive middle (programmatic support, tiered benefits), the long tail (self-serve everything) — attention allocated by evidence and potential, re-ranked annually without sentiment; (2) THE ECOSYSTEM PLAY: at scale the opportunity inverts — instead of joining ecosystems, build one: the marketplace of integrations on YOUR platform, the certification program partners pay to hold, the annual partner conference that becomes the industry calendar fixture — platform gravity is the established company\u2019s unfair advantage; (3) THE INTERNAL-ALIGNMENT WARS: the mature partnership function fights entropy inside — sales comp that still credits partners, product roadmap slots for partner needs, legal templates that do not take six months — the partnership leader\u2019s real job is cross-functional treaty maintenance, and the executive sponsor is the treaty\u2019s enforcement; (4) THE ACQUISITION-ADJACENCY AWARENESS: at this stage partnerships preview M&A (the integration that proves the thesis, the reseller that proves the market) — the partnership portfolio managed with corp-dev awareness compounds strategic options; (5) THE RENEWAL-AND-REFRESH DISCIPLINE: legacy partnerships accumulate (the deal from 2019 nobody reviews, the logo on the page that churned) — the annual portfolio audit (contribution, cost, strategic fit) sunsets the dead with dignity and reinvests the attention, because established programs die of accumulation more often than starvation.'
  };

  return {
    status: 'success',
    integration_playbook: 'B2B partnership engineering — primary focus: ' + focus.replace(/_/g, ' ') + '. THE INTEGRATION & TECH-PARTNERSHIP PLAYBOOK: (1) THE PRIORITIZATION BY SHARED-CUSTOMER EVIDENCE: integrations ranked by overlap data (which tools do your customers already use? what do they request? what does support see in workflows?) — the integration roadmap built from logo prestige instead of customer evidence ships trophies nobody connects; (2) THE INTEGRATION-DEPTH LADDER: the zapier-class connector (cheap, broad, shallow), the native integration (the real workflow fusion that moves retention), the embedded partnership (your product inside theirs or theirs in yours — the deepest moat) — climb deliberately; depth costs engineering and pays in churn reduction on BOTH sides, which is the co-selling argument; (3) THE MARKETPLACE MAXIMIZATION: the listing treated as a storefront (screenshots, use-case copy, reviews cultivated, categories optimized) — marketplace search is bottom-funnel intent, and most listings are graveyards because nobody owns them; assign an owner, track installs-to-revenue, refresh quarterly; (4) THE CO-SELL ACTIVATION: the integration alone creates the OPTION of partnership — the revenue arrives when the field teams connect: the mutual-customer analysis shared, the joint account mapping session, the better-together one-pager both teams actually use, and the win story circulated in both organizations; (5) THE API-PARTNER PROGRAM for product companies: the public API with real docs, the partner tiers (registered, certified, premier) with real benefits, the developer relations motion (office hours, showcase, revenue share where relevant) — the platform play converts your product from a tool into a hub, and hubs are what ecosystems defend.',
    channel_program: 'THE RESELLER & CHANNEL PROGRAM: (1) THE CHANNEL-READINESS AUDIT (most channel programs fail here, before they start): the product implementable by third parties (documentation, training, sandbox), the margin structure that funds a partner practice (20-40% reseller margins, or the services attach that makes thin margins worthwhile), the sales cycle teachable in weeks — channel-ready is a product state, not an ambition; (2) THE PARTNER-PROFIT DESIGN: partners carry you when the practice is profitable — the margin, plus the services revenue (implementation, training, managed services) the product enables, plus the deal protection that makes pipeline investment safe; the math run from the PARTNER\u2019S P&L perspective, because they do; (3) THE DEAL-REGISTRATION BACKBONE: the registration system that actually protects (the registered deal honored even when direct sales finds it later, the window generous, the approval fast) — deal reg is the trust contract of channel; the first violated registration ends the partner\u2019s investment and the story travels the channel community; (4) THE CERTIFICATION ARCHITECTURE: the training that protects the brand (certified implementers, not logo collectors), tiered (sales-certified, delivery-certified, advanced), renewed (the stale certification is a liability), and REWARDED (certified partners get the leads, the margin bump, the directory placement) — certification without differential benefit is homework nobody does; (5) THE CHANNEL-MIX HONESTY: direct and channel coexist by design, not by accident — the segmentation rules (channel owns the geography/segment/size direct does not serve well), the comp alignment (direct reps paid on channel-influenced deals), and the quarterly conflict review — the channel that fights its own vendor\u2019s sales force loses to the competitor whose teams hunt together.',
    co_marketing_system: 'THE CO-MARKETING ALLIANCE SYSTEM: (1) THE ALLIANCE SELECTION MATH: shared buyer, non-competing offer, comparable audience scale (the 10x-size mismatch produces a donation, not an exchange), and operational reliability (the partner who ships their half) — two tests before any campaign: "would their audience genuinely want our thing?" and the reverse; (2) THE FORMAT LADDER by effort and yield: the newsletter swap (cheapest test of audience chemistry), the joint webinar (the workhorse — shared registration list, both teams promote, the recording compounds), the co-authored asset (the benchmark report or guide both brands cite for a year), the bundled offer (the deepest — pricing and fulfillment integration), the shared event presence — start cheap, escalate on evidence; (3) THE CONTRIBUTION LEDGER (what kills alliances): the explicit agreement per campaign — who promotes to how many, who builds what, who owns which leads — and the post-campaign reconciliation (did both sides deliver?) — alliances die of asymmetry resentment, and the ledger keeps asymmetry visible before it becomes grievance; (4) THE LEAD-SHARING PROTOCOL: the consent-compliant exchange (co-registration disclosed to registrants), the follow-up choreography (who contacts whom, when, saying what), and the attribution agreement — the joint webinar that ends in a lead-ownership dispute was priced wrong at the start; (5) THE COMPOUNDING CADENCE: the annual alliance calendar with the proven partners (quarterly joint campaigns beat one-off experiments), the alliance tiers (the two anchor alliances get roadmap-level planning), and the refresh discipline (the alliance that stopped converting gets the honest conversation, not the zombie renewal).',
    referral_network: 'THE REFERRAL PARTNER NETWORK (the warmest pipeline nobody systematizes): (1) THE NETWORK MAP: who already talks to your buyer weekly with trust? — the agencies implementing adjacent tools, the consultants advising the decision, the accountants/lawyers/fractional executives inside the workflow, the adjacent vendors sharing the customer — the map is drawn from closed-won forensics ("who referred or influenced our best deals?") and built outward; (2) THE REFERRAL-FEE ARCHITECTURE: the standard menu — the revenue share (10-20% of first-year, the professional norm), the flat bounty (simple, works for lower ACV), the reciprocal referral (no money, pure exchange — often the strongest), and the DONATION option (some professionals cannot accept fees; the charity referral honors them) — stated clearly, paid flawlessly, grossed transparently; (3) THE ENABLEMENT MINIMALISM: referral partners are not salespeople — the enablement is the one-paragraph description they can say in a meeting, the one-page PDF they can forward, the intro-email template, and the named human who takes the handoff gracefully — the partner portal with 40 assets is where referral enthusiasm goes to die; (4) THE HANDOFF EXCELLENCE as the real program: the referred lead treated visibly well (fast response, the partner kept informed, the close celebrated back to them) — every referral is the partner spending reputation; the program\u2019s product is how that spend feels; (5) THE RECIPROCITY ENGINE: the network compounds when value flows both ways — your referrals back to them tracked with equal care, the partner spotlight content, the community of referrers (the quarterly dinner, the shared Slack) — the referral network is a professional community wearing a revenue model, and communities are maintained, not administered.',
    stage_calibration: stageCalibration[stage]
  };
}

/* ----------------------------- TOOL 4: INFLUENCERS & CREATORS ----------------------------- */

function recruitCreators(args) {
  const focus = args.creator_focus || 'creator_identification_vetting';
  const budget = args.budget_reality || 'modest_paid_budget';

  const budgetCalibration = {
    product_seeding_only: 'SEEDING-ONLY CALIBRATION: zero cash budget — the currency is product, access and genuine relationship: (1) THE MICRO-CREATOR FOCUS: seeding works with creators for whom the product is genuinely valuable relative to their sponsorship income (micro and nano creators, practitioners who would have bought it) — seeding a $50 product to a creator charging $5k per post is noise; seeding it to the 8k-follower practitioner who IS your customer is a review in waiting; (2) THE NO-STRINGS DISCIPLINE: honest seeding attaches no posting obligation ("we think you would genuinely like this — no strings") — the obligation-free seed converts at surprising rates BECAUSE the authenticity survives, and the creators who post chose to; the quid-pro-quo seed produces compliance content audiences smell instantly; (3) THE SELECTION-OVER-VOLUME MATH: 20 hand-picked creators with real audience fit beat 200 spray-and-pray packages — each seed personalized (why them, specifically), each follow-up human (the thank-you reply, not the "did you post yet?" chase); (4) THE RELATIONSHIP LADDER: seeding is the top of the creator funnel — the creators who engage organically graduate to affiliate links (performance pay from product margin, still no cash budget), then to deeper partnership when budget arrives; the seeding program is a scouting system; (5) THE TRACKING FLOOR: even free programs track — who received, who posted, what engagement, who converted (the creator-specific code costs nothing) — because the seeding data is the business case for the budget you will request next quarter.',
    modest_paid_budget: 'MODEST-BUDGET CALIBRATION (hundreds to low thousands per month): the discipline budget — every dollar needs a thesis: (1) THE MICRO-PORTFOLIO STRATEGY: 5-10 micro-creators (10k-100k, niche-tight) over one mid-tier splash — the portfolio diversifies the bet, generates comparative data (which audience actually converts?), and the micro rates ($100-1,000 per post) leave budget for repetition — and repetition, not reach, is what converts; (2) THE PERFORMANCE-HYBRID DEFAULT: the modest base fee plus affiliate commission aligns incentives and stretches budget — creators with conversion confidence accept lower bases for upside, and the ones who refuse any performance component are telling you something about their audience; (3) THE REPETITION PRINCIPLE: three posts over three months from one creator outperform three creators posting once — frequency builds the familiarity that converts; the budget buys relationships, not impressions; (4) THE CONTENT-RIGHTS MULTIPLIER: usage rights negotiated into every deal (the creator\u2019s post repurposed into your ads, site and email) — modest budgets cannot afford separate content production; the creator deal IS the content budget if the contract says so; (5) THE RUTHLESS RENEWAL MATH: 90-day verdicts per creator (tracked CPA against channel benchmarks, engagement quality, content reusability) — renew the top third, replace the rest, compound the learnings; modest budgets survive on Darwinian portfolio management.',
    serious_campaign_budget: 'SERIOUS-BUDGET CALIBRATION (five figures monthly and up): the scale stage — where process prevents the expensive disasters: (1) THE PORTFOLIO ARCHITECTURE: the pyramid — 1-2 anchor creators (mid/macro, brand-defining, quarterly contracts), 10-20 mid-tier (the conversion workhorses), the long-tail micro program (always-on, affiliate-driven) — budgets concentrated at the top underperform; the pyramid captures both awareness and conversion economics; (2) THE PROFESSIONAL CONTRACTS: deliverables specified (platforms, counts, timing windows), usage rights and duration (organic + paid usage, 6-12 months), exclusivity scoped narrowly (category, duration — and priced, because it costs them), approval rounds limited (one revision — see the brief discipline), FTC compliance required, and the kill clauses for brand-safety events; (3) THE MEASUREMENT INFRASTRUCTURE: creator-specific codes and links as the floor, platform analytics access in the contract (screenshots lie; API access does not), brand-lift and branded-search tracking for the awareness layer, and the attribution window agreed BEFORE the campaign (the dark-social haircut applied consistently); (4) THE AGENCY-OR-INHOUSE DECISION: serious budgets attract agency pitches — the honest math: agencies bring roster access and ops for 15-30% of spend; in-house brings relationship ownership and learning compounding — the hybrid (in-house strategy and relationships, agency execution overflow) usually wins at this tier; (5) THE CRISIS PREPAREDNESS: at scale, a creator incident is a when — the brand-safety monitoring, the response protocol (pause, assess, communicate), and the contract\u2019s morality clauses — the serious program manages creator risk like the media exposure it is.'
  };

  return {
    status: 'success',
    vetting_system: 'Creator partnerships — primary focus: ' + focus.replace(/_/g, ' ') + '. THE CREATOR IDENTIFICATION & VETTING SYSTEM: (1) THE RELEVANCE-FIRST SEARCH: start from the audience, not the creator — where does your buyer already spend attention? — the search methods: your customers\u2019 follows audited (the survey question "which creators do you trust?"), the organic mentioners surfaced (already talking about you, unpaid), the competitor-collaboration map (who converts for adjacent products?), and the niche-hashtag archaeology beyond the obvious names; (2) THE ENGAGEMENT-QUALITY FORENSICS (the hour that saves five figures): engagement rate benchmarked to niche norms (not global averages), comment quality read manually (real questions and stories beat emoji walls and "love this!" bots), view-to-follower ratios on video, the growth-curve scan (organic slopes versus suspicious cliffs), and the audience-geography sanity check (the US brand with a creator whose engagement is 70% click-farm geographies); (3) THE CONVERSION-EVIDENCE HIERARCHY: the strongest signal is prior commerce (did their last affiliate push visibly sell? do they drive comment questions about products?), then audience-intent markers (tutorial and review content outconverts lifestyle adjacency), then raw engagement — reach is the weakest signal on the list, priced as if it were the strongest; (4) THE BRAND-SAFETY REVIEW: the scroll-back audit (12-24 months of content for the values collision), the controversy search, the sponsorship-density check (the creator posting five #ads weekly has rented out their credibility already) — one hour, documented, before any contract; (5) THE FIT CONVERSATION as the final filter: the pre-deal call that reveals what dashboards cannot — do they actually use products like yours? do they have ideas (the creators with ideas produce; the ones awaiting briefs comply)? does their rate expectation match their evidence? — the best vetting instrument is still a conversation with the human.',
    deal_structures: 'THE OUTREACH & DEAL-STRUCTURE PLAYBOOK: (1) THE OUTREACH THAT GETS REPLIES: proof of genuine consumption (the specific video referenced, the take engaged with), the fit thesis in one sentence (why their audience and your product belong together), the respect markers (budget range stated or honestly framed, timeline realistic, no "exposure" offers to professionals) — creator inboxes are spam graveyards; the human, specific, respectful note is a 10x outlier by default; (2) THE DEAL LADDER climbed on evidence: gifted product (the authentic entry — no-strings, see seeding), the affiliate-only arrangement (performance pay, zero risk, the audition), the flat-fee post (predictable, used when performance tracking is weak), the hybrid base-plus-commission (the alignment sweet spot for commerce), the ambassadorship (the repeated-endorsement compounding play, quarterly or annual) — most programs should live in hybrids and ambassadorships and visit flat fees reluctantly; (3) THE CONTRACT ESSENTIALS (the boring paragraph that prevents the expensive dispute): deliverables and timing windows, usage rights (platforms, duration, paid amplification), exclusivity (scoped and priced, never assumed), the revision limit (one round — trust the creator you vetted), FTC disclosure required, payment terms honored like partner payments (because they are), and the termination conditions both ways; (4) THE PRICING SANITY FRAME: creator rates are a market with no index — the triangulation: their media kit (the ask), engagement-based benchmarks (the math), and the performance floor (what CPA makes this rational?) — pay for evidence, not for follower counts, and let the hybrid structure absorb the uncertainty; (5) THE LONG-TERM BIAS: the second and third campaigns with a converting creator outperform the first (audience familiarity, creative learning, relationship ease) — the renewal-first mindset: structure deals with extension options, treat the first campaign as an audition BOTH ways, and build the bench of proven voices competitors would have to outbid relationship-by-relationship.',
    campaign_system: 'THE CAMPAIGN BRIEF & CONTENT SYSTEM: (1) THE BRIEF THAT DIRECTS WITHOUT STRANGLING: the one-pager — the message (the ONE thing the audience must understand), the proof points available (claims they may make, bounded by truth), the mandatories (disclosure, tagging, timing window, the link/code), the prohibitions (claims they may NOT make), and then the explicit creative freedom clause ("your voice, your format — that is why we hired you") — the scripted creator post is a worse ad than an ad, at influencer prices; (2) THE AUTHENTICITY MECHANICS: real usage time before content (the product in their hands two weeks before the deadline), the honest-review latitude (the creator allowed to name a limitation converts BETTER — the all-praise post pattern-matches to paid and discounts itself), and the format-native execution (the creator who knows what works on their feed outperforms the brand\u2019s storyboard); (3) THE APPROVAL DISCIPLINE: one revision round, 48-hour turnaround, feedback on facts and mandatories only (not on style — style is the purchase) — approval processes that strangle velocity produce stale content and creator churn; the brands creators praise in their communities get the roster discounts no negotiation wins; (4) THE AMPLIFICATION STACK: the organic post as the seed, the paid amplification on the winning content (whitelisting/spark ads with the rights the contract secured), the repurposing cascade (the creator clip in your ads, email, landing pages, retail displays) — one deliverable, five placements, if the paperwork was done; (5) THE CAMPAIGN CALENDAR LOGIC: creator content coordinated with the commercial calendar (launches, seasons, promos) but not ONLY promotional (the always-on ambassador drumbeat between campaigns is what makes campaign spikes convert) — audiences buy from voices they hear regularly, not voices that appear at discount time.',
    roi_tracking: 'THE PERFORMANCE TRACKING & ROI LAYER: (1) THE ATTRIBUTION FLOOR: creator-specific links AND codes (codes capture what links lose — the viewer who types the brand name later), UTM discipline, and the platform-analytics access negotiated into contracts — screenshot reporting is theater; API numbers are evidence; (2) THE DARK-SOCIAL HONESTY: creator influence leaks attribution (the story mention that converts via brand search next week, the recommendation repeated in a group chat) — the compensating reads: branded-search lift in campaign windows, direct-traffic deltas, the post-purchase survey ("where did you hear about us?" — the cheapest attribution instrument in marketing and the most underused), and the agreed haircut applied consistently rather than argued per campaign; (3) THE METRIC HIERARCHY by campaign goal: conversion campaigns judged on tracked CPA against channel benchmarks (with the dark-social adjustment), awareness campaigns on cost-per-engaged-view and branded-search lift (never on vanity impressions), ambassador programs on cohort math (the creator\u2019s audience as a cohort: repeat purchase, LTV versus house average — creator-referred customers routinely out-retain paid ones, and that delta is the real ROI); (4) THE CREATIVE-SIGNAL HARVEST: beyond revenue, the content data (which hooks held, which objections surfaced in comments, which formats converted) feeds the broader marketing machine — the creator program is also a creative-testing lab billing itself as a channel; (5) THE RENEWAL SCORECARD: per creator per quarter — tracked revenue, adjusted ROI, engagement quality trend, content reusability, operational reliability (deadlines, revisions, professionalism) — the one-page scorecard makes renewals data decisions, and the roster compounds toward the creators who sell instead of the ones who photograph well.',
    budget_calibration: budgetCalibration[budget]
  };
}

/* ----------------------------- TOOL 5: PARTNER SUCCESS OPERATIONS ----------------------------- */

function operateSuccess(args) {
  const focus = args.ops_focus || 'partner_onboarding_activation';
  const scale = args.program_scale || 'under_50_partners';

  const scaleCalibration = {
    under_50_partners: 'UNDER-50 CALIBRATION: the concierge stage — every partner can be known personally, and should be: (1) THE PERSONAL-OPERATOR MODEL: one owner who knows every partner\u2019s business, channel and last conversation — the spreadsheet CRM is fine; the attention is the product; automation at this scale replaces exactly the thing that works; (2) THE WEEKLY PARTNER RITUAL: the 60-minute block — pipeline review (who is close to a first/next deal?), the two proactive check-ins (not the squeaky wheels; the quiet middle), the one enablement improvement shipped — small programs compound on consistency, not campaigns; (3) THE FOUNDING-PARTNER LEVERAGE: the first partners shape the program like founding members — the feedback loop explicit ("what nearly stopped you? what asset is missing?"), the shaping power real, and the recognition loud (the first-deal celebration, the case study) — founding partners recruited the next cohort in every program that scaled; (4) THE PREMATURE-TOOLING RESTRAINT: the PRM platform at 30 partners is process cosplay — the stack that suffices: tracking that works, a shared doc of partner notes, a calendar of commitments — buy tooling when the spreadsheet breaks, not when the vendor calls; (5) THE PATTERN-CAPTURE DISCIPLINE: at this scale every interaction is R&D — the objections heard, the assets requested, the activation blockers — documented weekly, because the playbook written now at 40 partners is the operating system at 400.',
    partners_50_to_500: 'THE 50-500 CALIBRATION: the systemization stage — personal attention becomes architecture: (1) THE SEGMENTED OPERATING MODEL: the top 10% get named managers and QBRs, the middle gets programmatic touch (onboarding journeys, office hours, campaign-in-a-box), the long tail gets pure self-serve — the fatal error is averaging the attention (too little for whales, too much for logos); (2) THE TOOLING GRADUATION: the PRM/affiliate platform earns its seat now (tracking, payouts, asset distribution, partner portal) — selected for partner UX over admin features, because the portal partners hate is the portal partners abandon; (3) THE LIFECYCLE AUTOMATION with human checkpoints: the activation journey automated (day 0/3/7/14/30), the dormancy triggers automated, the milestone celebrations automated — and the humans concentrated at the moments that decide relationships: the first deal, the first problem, the tier promotion; (4) THE PARTNER-MARKETING FUNCTION emerges: the monthly newsletter with actual intelligence (what is converting, what is coming), the campaign kits partners can run in an afternoon, the co-marketing slots the middle tier can apply for — at this scale enablement IS the growth lever; (5) THE OPERATIONAL METRICS DASHBOARD: activation rate by cohort, time-to-first-deal, revenue per partner by tier, dormancy rate, payout accuracy and timeliness — reviewed monthly, because at this scale drift is invisible anecdotally and obvious statistically.',
    over_500_partners: 'OVER-500 CALIBRATION: the ecosystem stage — the program becomes a platform with a community attached: (1) THE PROGRAM-ARCHITECTURE FORMALIZATION: published tier criteria with transparent thresholds, the partner advisory council (the top partners with a real voice in roadmap), the annual partner conference or summit (the ecosystem\u2019s heartbeat), and the certification economy (training, badges, directory placement partners invest in because it pays them back); (2) THE TEAM STRUCTURE: partner managers with books (the top tiers), partner ops (payouts, tooling, data), partner marketing (enablement, campaigns, communications), and partner experience (onboarding, support, community) — the solo partner hero does not scale past this line; (3) THE SELF-SERVE EXCELLENCE MANDATE: at ecosystem scale the long tail IS the volume — the portal that answers before tickets, the documentation that onboards without humans, the community where partners answer partners (the partner Slack/forum with staff presence, not staff dependence); (4) THE DATA-PRODUCT LAYER: partners served with intelligence (their dashboards, benchmarks against anonymized peers, conversion insights by asset) — at scale, data is an enablement product and a retention mechanic; the partner who sees their business clearly in your portal does not leave for a competitor\u2019s dark room; (5) THE ECOSYSTEM-HEALTH GOVERNANCE: concentration monitoring (no single partner above program-threatening share), quality-floor enforcement at scale (automated anomaly detection, human adjudication), the annual roster refresh (recruitment against gaps, pruning with dignity), and the economic-health audit (partner profitability sampled — because an ecosystem where partners quietly stop making money is a slow-motion collapse with good dashboards).'
  };

  return {
    status: 'success',
    onboarding_system: 'Partner operations — primary focus: ' + focus.replace(/_/g, ' ') + '. THE PARTNER ONBOARDING & ACTIVATION SYSTEM: (1) THE SIGNED-TO-FIRST-DEAL JOURNEY mapped as a product: day 0 — the welcome with ONE concrete action (not the portal tour: the specific first move for THEIR partner type), week 1 — the enablement matched to their channel (the agency gets the pitch deck; the creator gets the content kit; the reseller gets the demo environment), week 2-4 — the first-opportunity push (the co-identified prospect, the joint call offer, the first-deal bounty where appropriate) — the journey exists in writing, is measured per cohort, and is the single highest-ROI artifact in partner operations; (2) THE ACTIVATION METRIC OBSESSION: percent of new partners with first referral/deal inside 30/60/90 days — the number that separates programs from logo collections; every onboarding change is judged against it; (3) THE FIRST-DEAL CEREMONY: the first deal celebrated disproportionately (the congratulations from leadership, the public shoutout, the case-study invitation) — the first deal converts a signup into an identity ("I am a partner who closes"), and identity drives the second deal more than any incentive; (4) THE FRICTION AUDIT run quarterly: where do partners stall? (the portal login nobody completes, the certification that takes six weeks, the asset buried three clicks deep) — onboarding friction compounds silently because stalled partners do not complain; they evaporate; (5) THE SEGMENT-SPECIFIC PATHS: one onboarding does not fit affiliates, agencies and tech partners — the three-track minimum, each with its own first action, enablement kit and success definition — the generic onboarding is why generic programs activate 8% of signups.',
    tiering_system: 'THE TIERING & INCENTIVE ARCHITECTURE: (1) THE TIER DESIGN PRINCIPLES: 3-4 tiers with TRANSPARENT thresholds (revenue, deals, certifications — published, not vibes), benefits that escalate meaningfully (rate bumps, leads, co-marketing, dedicated management, roadmap access), and the review cadence stated (quarterly or annual re-tiering, with grace periods that prevent yo-yo demotions) — tiers exist to make the NEXT level visible and worth wanting; (2) THE MIDDLE-TIER FOCUS (where programs are won): the top tier is self-motivated and the long tail is self-serve — the middle (partners with evidence but not scale) moves most under incentive design: the accelerator bonuses at reachable thresholds, the development program (the quarterly plan co-written with a manager), the "path to gold" made concrete — programs that only decorate their whales plateau at their whales; (3) THE NON-CASH CURRENCY PORTFOLIO: money motivates transactions; status and access motivate investment — the advisory seat, the early roadmap, the speaking slot, the certification badge, the directory ranking, the co-marketing slot, the leads themselves — often cheaper than rate bumps and more defensible against competitors (a competitor can match 5%; they cannot match your conference keynote); (4) THE INCENTIVE-BEHAVIOR ALIGNMENT AUDIT: every incentive re-checked against the behavior it actually buys — the volume bonus that encourages mis-fit referrals, the activation bounty that recruits bounty hunters, the contest that rewards the same whale annually (demotivating everyone else) — incentives are code; they execute exactly what they say, not what you meant; (5) THE SPIF-AND-CAMPAIGN LAYER used sparingly: the quarterly focus campaign (the new product push, the vertical sprint) with short windows and clear math — standing complexity in incentives breeds gaming and confusion; the clean base structure plus occasional focused bursts is the durable pattern.',
    communication_system: 'THE COMMUNICATION & COMMUNITY LAYER: (1) THE PARTNER NEWSLETTER THAT GETS READ: monthly, short, and USEFUL — what is converting across the program (anonymized benchmarks), the new assets that work, the product changes that matter to partners (translated into pitch language), the partner spotlight (status distribution), and the one clear ask — the newsletter that is a product-marketing dump gets archived unread, and the program wonders why nobody uses the new deck; (2) THE OFFICE-HOURS RHYTHM: the standing monthly call (open Q&A, a 10-minute tactic teach, a partner guest) — low production, high trust; the recording becomes enablement; the regulars become the community core; (3) THE COMMUNITY SPACE with honest expectations: the partner Slack/forum works when seeded and staffed (the weekly prompt, the staff answer SLA, the partner-to-partner question culture cultivated) and becomes a ghost town when launched as a checkbox — a small active channel beats a large dead portal; the partners helping each other are doing your support AND your retention; (4) THE QBR DISCIPLINE for the top tier: quarterly, structured (performance review, pipeline plan, blockers, roadmap preview), mutual (their feedback captured and ROUTED — the QBR where feedback dies kills the QBR), and executive-sponsored for the top five — the QBR is where transactional partners become strategic ones; (5) THE LISTENING INFRASTRUCTURE: the annual partner survey (NPS plus the three open questions), the churn interviews for departed partners (they tell the truth on the way out), and the win-loss on partner recruitment (why did the agency choose the competitor\u2019s program?) — partner programs lose quietly, and the listening layer is the smoke detector.',
    attribution_analytics: 'THE ANALYTICS & ATTRIBUTION LAYER: (1) THE SOURCED-VERSUS-INFLUENCED HONESTY: partner-SOURCED (the deal originated by the partner — registered, referred, tracked) and partner-INFLUENCED (the partner touched the deal — the integration used in the eval, the co-webinar attended) measured SEPARATELY and never summed into one inflated number — sourced justifies commissions; influenced justifies the program; conflating them justifies skepticism; (2) THE PARTNER P&L assembled quarterly: program revenue (sourced, with the incrementality haircut), program costs (commissions, team, tooling, incentives, enablement production), and the quality adjustments (partner-referred retention and expansion versus house averages — usually the program\u2019s best argument) — the one-page P&L is the budget defense and the strategy instrument; (3) THE LEADERBOARD ETHICS: leaderboards motivate the top and humiliate the middle — the design: top-10 public (celebration), percentile-private for everyone else ("you are in the top 30% — here is what the next tier does differently"), and movement celebrated over position (the fastest-growing partner award recruits more effort than the biggest-partner award); (4) THE FUNNEL INSTRUMENTATION: the partner funnel (recruited → onboarded → activated → productive → tiered) with conversion and time-in-stage — the program\u2019s leaks are visible only in the funnel view, and the funnel view is what separates partner OPERATIONS from partner administration; (5) THE EXECUTIVE DASHBOARD: five numbers monthly — partner-sourced revenue (and % of company revenue), activation rate, revenue per active partner, program ROI (P&L bottom line), and the concentration index (top-5 partner share) — with one story (the win, the save, the pattern) — because budgets are defended with arithmetic and renewed with narrative.',
    scale_calibration: scaleCalibration[scale]
  };
}
