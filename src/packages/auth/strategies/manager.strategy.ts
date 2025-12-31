import { AuthStrategy, StrategyProvider } from "../../../core/contracts/strategy.base";
import { verifyPassword } from "../../../core/utils/auth/password";
import { generateToken, verifyToken } from "../../../core/utils/auth/jwt";
import { ManagerRepository } from "../../manager/manager.repo";

type ManagerCredentials = { username: string; password: string };
type ManagerProfile = { id: string; role: "manager"; username: string };

export class ManagerStrategy implements AuthStrategy<ManagerCredentials, ManagerProfile> {
  name = 'manager' as StrategyProvider;

  private managerRepo: ManagerRepository;
  public constructor(managerRepo: ManagerRepository) {
    this.managerRepo = managerRepo;
  }

  async authenticate(credentials: ManagerCredentials): Promise<ManagerProfile | null> {
    const manager = await this.managerRepo.findOne({
      username: credentials.username
    });
    if (!manager) return null;

    const isPasswordValid = await verifyPassword(credentials.password, manager.password);
    if (!isPasswordValid) return null;

    return { id: manager.id, role: "manager", username: manager.username };
  }

  async login(credentials: ManagerCredentials): Promise<{ user: ManagerProfile; token: { accessToken: string; refreshToken?: string; }; }> {
    const user = await this.authenticate(credentials);
    if (!user) return null;

    const token = await this.issueTokens(user);

    return { user, token };
  }

  async getUser(credentials: ManagerCredentials): Promise<ManagerProfile> {
    const manager = await this.managerRepo.findOne({
      username: credentials.username
    });
    return { id: manager.id, role: "manager", username: manager };
  }

  async logout(subject_id: number): Promise<void> {
    console.log(subject_id);
    
  }

  async issueTokens(user: ManagerProfile): Promise<{ accessToken: string; refreshToken?: string; }> {
    const accessToken = generateToken({ id: user.id, role: user.role });
    return { accessToken };
  }

  async verify(token: string): Promise<ManagerProfile | null> {
    const payload = verifyToken<{ id: number; role: string }>(token);
    if (!payload) return null;

    const manager = await this.managerRepo.findById(payload.id);
    if (!manager) return null;

    return { id: manager.id, role: "manager", username: manager.username };
  }
}


