import type { Post } from "@/lib/blog";

export const post: Post = {
  slug: "cloud-cost-is-an-architecture-problem",
  title: "Cloud cost is an architecture problem wearing a finance costume",
  subtitle:
    "Reserved instances and rightsizing buy you a quarter. The structural savings come from decisions made long before the bill.",
  body: `Every cloud cost programme starts the same way: a spreadsheet, a list of oversized instances, and a number that goes down for one quarter.

Then it goes back up, because nothing structural changed. The team that ran the rightsizing exercise moves on to the next priority, new services get provisioned at whatever default the console suggests, and eighteen months later someone opens the bill, is surprised again, and schedules another rightsizing sprint. We have watched this cycle repeat at three different clients before they called us, and the pattern is identical every time: cost programmes that treat spend as a finance problem instead of an architecture problem buy a quarter of relief and nothing more.

## Where the money actually goes

Egress between services that should have been colocated. Idle capacity held for a peak that happens twice a year. Data written three times because three teams each wanted their own copy. None of those are procurement problems. They are architecture decisions with an invoice attached, made months or years before anyone looked at a cost dashboard.

## The rightsizing trap

Rightsizing an instance is real, measurable, and almost always temporary. It fixes a symptom, an oversized VM that nobody adjusted after a traffic pattern changed, without touching the reason the VM was oversized in the first place, which is usually that nobody owns the decision to right it going forward. Six months after a rightsizing exercise, we routinely find that a third of the instances have crept back up, not because the workload grew but because a default in a deployment template was left generous and nobody revisited it.

The teams that keep costs down after the initial cut are the ones who turn rightsizing into a standing check rather than a project. That means baking utilization thresholds into the deployment pipeline itself, so a service that consistently runs under twenty percent CPU gets flagged before the next release, not eighteen months later during the next cost sprint.

## Data gravity and the copies nobody deletes

The most expensive line item we find in almost every cloud cost review is not compute, it is data that exists in more places than anyone can explain. A data warehouse team extracts a nightly copy for their own pipeline. An analytics team, unable to get timely access, builds their own extract from the same source. A disaster recovery process replicates all of it to a second region, including the two redundant copies nobody remembers requesting. Storage is cheap per gigabyte and expensive at the scale these copies accumulate, and egress charges for moving that data between regions and services compound the problem quietly, appearing as a diffuse increase across a dozen line items rather than one obvious offender.

Fixing this is not a storage tier optimization, it is an ownership problem. Someone needs the authority to say a dataset has one canonical home and every other copy is either a documented, time-boxed cache or it gets deleted. Without that authority, the copies always win, because building your own copy is always the path of least resistance for whichever team needs the data next.

## Committing capacity without committing architecture

Reserved instances and savings plans are a legitimate lever, and we recommend them, but they carry a trap of their own: committing spend to a shape of infrastructure locks in whatever architecture produced that shape, reserved and discounted, for one to three years. A team that commits capacity to a monolith they are actively trying to decompose has just made the decomposition more expensive to finish, because every service peeled off the monolith now competes with a reservation sized for the old architecture. We advise clients to commit capacity to the floor of their usage, the part that genuinely will not change, and leave the growth margin on-demand until the architecture it is running on has stabilized.

## Making cost a build-time signal

The change that lasts. Put the cost of a design decision in front of the person making it, at the time they make it. A pipeline showing the projected monthly cost of a Terraform change does more for spend than a quarterly review ever will, because it moves the feedback loop from months to minutes, and it puts the number in front of the engineer who is actually choosing the instance type, the replication factor, the retention period, rather than a finance team who only sees the aggregate bill after the fact and has no way to trace it back to a specific pull request.

This is a genuinely small engineering investment relative to its payoff: a CI check that runs a cost estimation tool against infrastructure-as-code diffs, posts the delta on the pull request, and requires a second approval past a threshold. It does not block anyone from spending money on purpose. It stops the much larger category of spend that happens because nobody realized what a default setting cost until the invoice arrived.

## What we tell finance

The uncomfortable message we give every client's finance team is that a cost review is a lagging indicator, and lagging indicators cannot prevent the thing they are measuring. By the time a bill shows a spike, the architecture decision that caused it shipped weeks or months earlier, and the team that made it has moved on to the next feature. Real cost control lives in the same feedback loops as code quality and security: automated, immediate, and attached to the decision rather than the invoice. Finance's job in that model is not to chase savings after the fact, it is to set the thresholds the pipeline enforces and trust the engineering process to hold the line between reviews, which is a very different, and far less exhausting, way to run a cost programme.`,
  cover: "/img/network.jpg",
  coverAlt: "Server room network cabling and rack hardware.",
  tags: ["Cloud"],
  author: "Pixorama",
  date: "2026-06-30",
  status: "published",
};
