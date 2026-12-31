module "repo" {
  source = "github.com/arsdehnel/automation//open-tofu/modules/github-repo"

  repo_name        = var.repo_name
  repo_description = "Travel tracker fun"
  is_product       = false
  required_checks = [
    "plan-github-setup / plan-open-tofu",
    "run-tests / run-tests",
    "create-release-dry-run / create-release-dry-run",
    "lint-code / lint-code",
    "lint-commits / lint-commits",
  ]
}
